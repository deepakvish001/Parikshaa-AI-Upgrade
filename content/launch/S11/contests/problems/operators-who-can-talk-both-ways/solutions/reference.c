#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a < b) - (a > b);
}
/* each item is range * 2^20 + depth */
static long long count_pairs(long long* items, int count, int* bit) {
    qsort(items, count, sizeof(long long), by_value);
    int size = 1;
    for (int i = 0; i < count; i++) {
        int d = (int)(items[i] & 1048575);
        if (d + 1 > size) size = d + 1;
    }
    memset(bit, 0, (size + 1) * sizeof(int));
    long long total = 0;
    for (int i = 0; i < count; i++) {
        int reach = (int)(items[i] >> 20), d = (int)(items[i] & 1048575);
        int top = reach - d + 1 < size ? reach - d + 1 : size;
        for (int k = top; k > 0; k -= k & -k) total += bit[k];
        for (int k = d + 1; k <= size; k += k & -k) bit[k]++;
    }
    return total;
}

/* r[1..n] are the ranges; tunnel i joins a[i] and b[i]. Returns the number of pairs. */
long long talking_pairs(int n, const int* r, const int* a, const int* b) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc(2 * n * sizeof(int));
    int* to = malloc(2 * n * sizeof(int));
    int m = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < n - 1; i++) {
        to[m] = b[i]; nxt[m] = head[a[i]]; head[a[i]] = m++;
        to[m] = a[i]; nxt[m] = head[b[i]]; head[b[i]] = m++;
    }
    char* gone = calloc(n + 1, 1);
    int* up = calloc(n + 1, sizeof(int));
    int* size = calloc(n + 1, sizeof(int));
    int* depth = calloc(n + 1, sizeof(int));
    int* bit = calloc(n + 3, sizeof(int));
    int* order = malloc(n * sizeof(int));
    int* todo = malloc((n + 1) * sizeof(int));
    long long* items = malloc(n * sizeof(long long));
    long long* branch = malloc(n * sizeof(long long));
    int waiting = 0;
    todo[waiting++] = 1;
    long long pairs = 0;
    while (waiting > 0) {
        int root = todo[--waiting];
        int total = 1;
        order[0] = root;
        up[root] = 0;
        for (int i = 0; i < total; i++) {
            int v = order[i];
            for (int e = head[v]; e >= 0; e = nxt[e]) {
                int u = to[e];
                if (u != up[v] && !gone[u]) {
                    up[u] = v;
                    order[total++] = u;
                }
            }
        }
        for (int i = 0; i < total; i++) size[order[i]] = 1;
        int centre = root;
        for (int i = total - 1; i >= 0; i--) {
            int v = order[i];
            if (2 * size[v] >= total) {
                centre = v;
                break;
            }
            size[up[v]] += size[v];
        }
        gone[centre] = 1;
        int all = 0;
        items[all++] = (long long)r[centre] << 20;
        for (int c = head[centre]; c >= 0; c = nxt[c]) {
            int start = to[c];
            if (gone[start]) continue;
            todo[waiting++] = start;
            int count = 1, live = 0;
            order[0] = start;
            up[start] = centre;
            depth[start] = 1;
            for (int i = 0; i < count; i++) {
                int v = order[i];
                if (r[v] >= depth[v]) branch[live++] = ((long long)r[v] << 20) | depth[v];
                for (int e = head[v]; e >= 0; e = nxt[e]) {
                    int u = to[e];
                    if (u != up[v] && !gone[u]) {
                        up[u] = v;
                        depth[u] = depth[v] + 1;
                        order[count++] = u;
                    }
                }
            }
            memcpy(items + all, branch, live * sizeof(long long));
            all += live;
            pairs -= count_pairs(branch, live, bit);
        }
        pairs += count_pairs(items, all, bit);
    }
    free(head); free(nxt); free(to); free(gone); free(up); free(size);
    free(depth); free(bit); free(order); free(todo); free(items); free(branch);
    return pairs;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* r = malloc((n + 1) * sizeof(int));
    int* a = malloc(n * sizeof(int));
    int* b = malloc(n * sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &r[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", talking_pairs(n, r, a, b));
    return 0;
}
