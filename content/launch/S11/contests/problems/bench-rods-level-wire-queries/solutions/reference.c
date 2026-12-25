#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* For question k writes the number of wires to wires[k] and the sum of lengths to totals[k]. */
void wire_queries(int n, const int* h, int q, const int* x, const int* y, long long* wires, long long* totals) {
    int size = 1;
    while (size < n) size *= 2;
    int** lefts = (int**)calloc(2 * size, sizeof(int*));
    int** lens = (int**)calloc(2 * size, sizeof(int*));
    long long** sums = (long long**)calloc(2 * size, sizeof(long long*));
    int* count = (int*)calloc(2 * size, sizeof(int));
    int* st = (int*)calloc(n, sizeof(int));
    int* found = (int*)calloc(n, sizeof(int));
    int top = 0;
    for (int j = 0; j < size; j++) {
        int c = 0;
        if (j < n) {
            while (top > 0 && h[st[top - 1]] < h[j]) found[c++] = st[--top];
            if (top > 0) {
                found[c++] = st[top - 1];
                if (h[st[top - 1]] == h[j]) top--;
            }
            st[top++] = j;
        }
        count[size + j] = c;
        lefts[size + j] = (int*)malloc((c + 1) * sizeof(int));
        lens[size + j] = (int*)malloc((c + 1) * sizeof(int));
        for (int i = 0; i < c; i++) {
            lefts[size + j][i] = found[c - 1 - i];
            lens[size + j][i] = j - found[c - 1 - i];
        }
    }
    for (int v = 2 * size - 1; v > 0; v--) {
        if (v < size) {
            int a = count[2 * v], b = count[2 * v + 1];
            count[v] = a + b;
            lefts[v] = (int*)malloc((a + b + 1) * sizeof(int));
            lens[v] = (int*)malloc((a + b + 1) * sizeof(int));
            for (int k = 0, i = 0, j = 0; k < a + b; k++) {
                if (j >= b || (i < a && lefts[2 * v][i] <= lefts[2 * v + 1][j])) {
                    lefts[v][k] = lefts[2 * v][i];
                    lens[v][k] = lens[2 * v][i++];
                } else {
                    lefts[v][k] = lefts[2 * v + 1][j];
                    lens[v][k] = lens[2 * v + 1][j++];
                }
            }
        }
        sums[v] = (long long*)calloc(count[v] + 1, sizeof(long long));
        for (int i = 0; i < count[v]; i++) sums[v][i + 1] = sums[v][i] + lens[v][i];
    }
    long long last = 0;
    for (int k = 0; k < q; k++) {
        int l = (int)((x[k] + last) % n), r = (int)((y[k] + last) % n);
        if (l > r) {
            int t = l;
            l = r;
            r = t;
        }
        long long got = 0, total = 0;
        for (int a = l + size, b = r + size + 1; a < b; a >>= 1, b >>= 1) {
            for (int side = 0; side < 2; side++) {
                int v;
                if (side == 0 && (a & 1)) v = a++;
                else if (side == 1 && (b & 1)) v = --b;
                else continue;
                int lo = 0, hi = count[v];
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (lefts[v][mid] < l) lo = mid + 1;
                    else hi = mid;
                }
                got += count[v] - lo;
                total += sums[v][count[v]] - sums[v][lo];
            }
        }
        wires[k] = got;
        totals[k] = total;
        last = total;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    int* x = (int*)malloc(q * sizeof(int));
    int* y = (int*)malloc(q * sizeof(int));
    long long* wires = (long long*)malloc(q * sizeof(long long));
    long long* totals = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) if (scanf("%d", &h[i]) != 1) return 0;
    for (int i = 0; i < q; i++) if (scanf("%d %d", &x[i], &y[i]) != 2) return 0;
    wire_queries(n, h, q, x, y, wires, totals);
    for (int i = 0; i < q; i++) printf("%lld %lld\n", wires[i], totals[i]);
    return 0;
}
