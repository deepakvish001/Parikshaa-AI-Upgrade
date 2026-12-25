#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common(int a, int b) {
    while (b) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}
/* events: q rows of {type, a, b}. Writes the type 2 answers into out and returns how many. */
int billing_units(int n, const int* reading, int q, const int* events, int* out) {
    int* a = (int*)malloc(n * sizeof(int));
    memcpy(a, reading, n * sizeof(int));
    int size = n > 1 ? n - 1 : 1;
    int* tree = (int*)calloc(2 * size, sizeof(int));
    for (int k = 0; k + 1 < n; k++) tree[size + k] = abs(a[k + 1] - a[k]);
    for (int v = size - 1; v > 0; v--) tree[v] = common(tree[2 * v], tree[2 * v + 1]);
    int count = 0;
    for (int i = 0; i < q; i++) {
        int x = events[3 * i + 1], y = events[3 * i + 2];
        if (events[3 * i] == 1) {
            a[x - 1] = y;
            for (int k = x - 2; k <= x - 1; k++) {
                if (k < 0 || k >= n - 1) continue;
                int v = size + k;
                tree[v] = abs(a[k + 1] - a[k]);
                for (v /= 2; v > 0; v /= 2) tree[v] = common(tree[2 * v], tree[2 * v + 1]);
            }
            continue;
        }
        int g = 0;
        for (int lo = size + x - 1, hi = size + y - 1; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) g = common(g, tree[lo++]);
            if (hi & 1) g = common(g, tree[--hi]);
        }
        out[count++] = g;
    }
    free(a);
    free(tree);
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* reading = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &reading[i]);
    int* events = (int*)malloc(3 * q * sizeof(int));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &events[i]);
    int* out = (int*)malloc(q * sizeof(int));
    int count = billing_units(n, reading, q, events, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    return 0;
}
