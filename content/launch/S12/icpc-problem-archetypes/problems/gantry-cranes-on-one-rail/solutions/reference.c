#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void add_at(long long* tree, int n, int at, long long amount) {
    for (at++; at <= n; at += at & -at) tree[at] += amount;
}

static long long sum_to(const long long* tree, int at) {
    long long total = 0;
    for (; at > 0; at &= at - 1) total += tree[at];
    return total;
}

/* the position of the k-th marked start, k from 1 */
static int kth(const long long* marks, int n, long long k) {
    int at = 0;
    int step = 1;
    while (step * 2 <= n) step *= 2;
    for (; step; step /= 2) {
        if (at + step <= n && marks[at + step] < k) {
            at += step;
            k -= marks[at];
        }
    }
    return at;
}
/* kind[k] is 1 or 2, crane[k] counts from 1. Writes the answers of type 2 and returns how many. */
int rail_cranes(long long g, long long length, int n, const long long* positions, int q, const int* kind, const int* crane, const long long* x, long long* answers) {
    long long top = length - (long long)(n - 1) * g;
    long long* tree = (long long*)calloc(n + 1, sizeof(long long));
    long long* marks = (long long*)calloc(n + 1, sizeof(long long));
    long long* value = (long long*)malloc(n * sizeof(long long));
    char* start = (char*)malloc(n);
    for (int i = 0; i < n; i++) {
        value[i] = positions[i] - (long long)i * g;
        start[i] = 1;
        add_at(marks, n, i, 1);
    }
    int count = 0;
    for (int c = 0; c < q; c++) {
        int i = crane[c] - 1;
        if (kind[c] == 2) {
            answers[count++] = sum_to(tree, i + 1);
            continue;
        }
        long long y = x[c] - (long long)i * g;
        if (y < 0) y = 0;
        if (y > top) y = top;
        int s = kth(marks, n, sum_to(marks, i + 1));
        long long old = value[s];
        if (y > old) {
            int a = i;
            long long have = old;
            while (1) {
                long long rank = sum_to(marks, a + 1);
                int z = rank < sum_to(marks, n) ? kth(marks, n, rank + 1) : n;
                add_at(tree, n, a, y - have);
                if (z < n) add_at(tree, n, z, have - y);
                int stop = z == n || value[z] >= y;
                if (a != i) {
                    start[a] = 0;
                    add_at(marks, n, a, -1);
                }
                if (stop) break;
                a = z;
                have = value[z];
            }
            if (!start[i]) {
                start[i] = 1;
                add_at(marks, n, i, 1);
            }
            value[i] = y;
        } else if (y < old) {
            int z = i + 1;
            if (z < n && !start[z]) {
                start[z] = 1;
                value[z] = old;
                add_at(marks, n, z, 1);
            }
            int at = kth(marks, n, sum_to(marks, i + 1));
            while (at >= 0 && value[at] > y) {
                add_at(tree, n, at, value[at] - y);
                if (z < n) add_at(tree, n, z, y - value[at]);
                z = at;
                start[z] = 0;
                add_at(marks, n, z, -1);
                long long rank = sum_to(marks, z);
                at = rank > 0 ? kth(marks, n, rank) : -1;
            }
            start[z] = 1;
            value[z] = y;
            add_at(marks, n, z, 1);
        }
    }
    free(tree);
    free(marks);
    free(value);
    free(start);
    return count;
}

int main(void) {
    int n, q;
    long long g, length;
    if (scanf("%d %d %lld %lld", &n, &q, &g, &length) != 4) return 0;
    long long* positions = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &positions[i]);
    int* kind = (int*)malloc(q * sizeof(int));
    int* crane = (int*)malloc(q * sizeof(int));
    long long* x = (long long*)calloc(q, sizeof(long long));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int k = 0; k < q; k++) {
        scanf("%d %d", &kind[k], &crane[k]);
        if (kind[k] == 1) scanf("%lld", &x[k]);
    }
    int count = rail_cranes(g, length, n, positions, q, kind, crane, x, answers);
    for (int k = 0; k < count; k++) printf("%lld\n", answers[k]);
    free(positions);
    free(kind);
    free(crane);
    free(x);
    free(answers);
    return 0;
}
