#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h[0..n-1] are the readings; question k covers days l[k]..r[k], counted from 1. Writes q lengths. */
void steady_stretch(int n, int d, const int* h, int q, const int* l, const int* r, int* answer) {
    int* far = (int*)malloc(n * sizeof(int));
    int* high = (int*)calloc(n, sizeof(int));
    int* low = (int*)calloc(n, sizeof(int));
    int hh = 0, ht = 0, lh = 0, lt = 0, end = 0;
    for (int i = 0; i < n; i++) {
        while (end < n) {
            int v = h[end];
            int top = hh < ht && h[high[hh]] > v ? h[high[hh]] : v;
            int bottom = lh < lt && h[low[lh]] < v ? h[low[lh]] : v;
            if (top - bottom > d) break;
            while (hh < ht && h[high[ht - 1]] <= v) ht--;
            high[ht++] = end;
            while (lh < lt && h[low[lt - 1]] >= v) lt--;
            low[lt++] = end;
            end++;
        }
        far[i] = end - 1;
        if (high[hh] == i) hh++;
        if (low[lh] == i) lh++;
    }
    int* table[16];
    table[0] = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) table[0][i] = far[i] - i + 1;
    int levels = 1;
    for (int w = 1; 2 * w <= n; w *= 2, levels++) {
        table[levels] = (int*)malloc(n * sizeof(int));
        for (int i = 0; i + 2 * w <= n; i++) {
            int x = table[levels - 1][i], y = table[levels - 1][i + w];
            table[levels][i] = x > y ? x : y;
        }
    }
    for (int k = 0; k < q; k++) {
        int a = l[k] - 1, b = r[k] - 1;
        int lo = a, hi = b;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (far[mid] >= b) hi = mid;
            else lo = mid + 1;
        }
        int best = b - lo + 1;
        if (lo > a) {
            int j = 31 - __builtin_clz(lo - a);
            if (table[j][a] > best) best = table[j][a];
            if (table[j][lo - (1 << j)] > best) best = table[j][lo - (1 << j)];
        }
        answer[k] = best;
    }
    for (int j = 0; j < levels; j++) free(table[j]);
    free(far);
    free(high);
    free(low);
}

int main(void) {
    int n, q, d;
    if (scanf("%d %d %d", &n, &q, &d) != 3) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &l[i], &r[i]);
    steady_stretch(n, d, h, q, l, r, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    free(h);
    free(l);
    free(r);
    free(answer);
    return 0;
}
