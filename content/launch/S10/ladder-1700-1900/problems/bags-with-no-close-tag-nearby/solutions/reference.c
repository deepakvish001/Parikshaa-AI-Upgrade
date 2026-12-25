#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

static int lowest(const long long* keys, int count, long long x) {
    int low = 0, high = count;
    while (low < high) {
        int mid = (low + high) / 2;
        if (keys[mid] < x) low = mid + 1;
        else high = mid;
    }
    return low;
}

/* found[i] gets the position (from 1) of the latest earlier look-alike of bag i + 1, 0 if none. */
void nearest_before(int n, const long long* w, long long D, int* found) {
    long long* keys = (long long*)malloc(n * sizeof(long long));
    memcpy(keys, w, n * sizeof(long long));
    qsort(keys, n, sizeof(long long), by_value);
    int count = 0;
    for (int i = 0; i < n; i++)
        if (count == 0 || keys[count - 1] != keys[i]) keys[count++] = keys[i];
    int size = 1;
    while (size < count) size *= 2;
    int* tree = (int*)calloc(2 * size, sizeof(int));
    for (int i = 1; i <= n; i++) {
        int a = size + lowest(keys, count, w[i - 1] - D);
        int b = size + lowest(keys, count, w[i - 1] + D + 1);
        int best = 0;
        for (; a < b; a >>= 1, b >>= 1) {
            if (a & 1) {
                if (tree[a] > best) best = tree[a];
                a++;
            }
            if (b & 1) {
                --b;
                if (tree[b] > best) best = tree[b];
            }
        }
        found[i - 1] = best;
        for (int node = size + lowest(keys, count, w[i - 1]); node > 0; node >>= 1) tree[node] = i;
    }
    free(keys);
    free(tree);
}

void count_clear(int n, const long long* w, long long D, int q, const int* ql, const int* qr, int* answer) {
    int* left = (int*)malloc(n * sizeof(int));
    int* back = (int*)malloc(n * sizeof(int));
    long long* reversed = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) reversed[i] = w[n - 1 - i];
    nearest_before(n, w, D, left);
    nearest_before(n, reversed, D, back);
    /* change 2i adds bag i + 1, change 2i + 1 removes it */
    int* head = (int*)malloc((n + 2) * sizeof(int));
    int* link = (int*)malloc(2 * n * sizeof(int));
    for (int l = 0; l <= n + 1; l++) head[l] = -1;
    for (int i = 1; i <= n; i++) {
        int at[2] = {left[i - 1] + 1, i + 1};
        for (int k = 0; k < 2; k++) {
            int id = 2 * (i - 1) + k;
            link[id] = head[at[k]];
            head[at[k]] = id;
        }
    }
    int* first = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    for (int l = 0; l <= n; l++) first[l] = -1;
    for (int k = 0; k < q; k++) {
        next[k] = first[ql[k]];
        first[ql[k]] = k;
    }
    int* tree = (int*)calloc(n + 2, sizeof(int));
    for (int l = 1; l <= n; l++) {
        for (int id = head[l]; id >= 0; id = link[id]) {
            int i = id / 2 + 1, high = n - back[n - i], sign = id % 2 ? -1 : 1;
            for (int at = i; at <= n; at += at & -at) tree[at] += sign;
            for (int at = high + 1; at <= n; at += at & -at) tree[at] -= sign;
        }
        for (int k = first[l]; k >= 0; k = next[k]) {
            int total = 0;
            for (int at = qr[k]; at > 0; at &= at - 1) total += tree[at];
            answer[k] = total;
        }
    }
    free(left);
    free(back);
    free(reversed);
    free(head);
    free(link);
    free(first);
    free(next);
    free(tree);
}

int main(void) {
    int n, q;
    long long D;
    if (scanf("%d %d %lld", &n, &q, &D) != 3) return 0;
    long long* w = (long long*)malloc(n * sizeof(long long));
    int* ql = (int*)malloc(q * sizeof(int));
    int* qr = (int*)malloc(q * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &ql[k], &qr[k]);
    count_clear(n, w, D, q, ql, qr, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    return 0;
}
