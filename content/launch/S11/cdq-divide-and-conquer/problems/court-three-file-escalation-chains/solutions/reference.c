#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* got[j] = number of i < j with v[i] < v[j] and p[i] <= p[j] */
static void below(int n, const int* v, const int* p, long long* got) {
    const int top = 100001;
    int* tree = (int*)calloc(top + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* merged = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) { order[i] = i; got[i] = 0; }
    for (int width = 1; width < n; width *= 2) {
        for (int lo = 0; lo + width < n; lo += 2 * width) {
            int mid = lo + width, hi = lo + 2 * width < n ? lo + 2 * width : n;
            int i = lo, out = lo;
            for (int q = mid; q < hi; q++) {
                int j = order[q];
                while (i < mid && v[order[i]] < v[j]) {
                    for (int k = p[order[i]]; k <= top; k += k & -k) tree[k]++;
                    merged[out++] = order[i++];
                }
                long long s = 0;
                for (int k = p[j]; k > 0; k &= k - 1) s += tree[k];
                got[j] += s;
                merged[out++] = j;
            }
            for (int t = lo; t < i; t++)
                for (int k = p[order[t]]; k <= top && tree[k]; k += k & -k) tree[k] = 0;
            while (i < mid) merged[out++] = order[i++];
            for (int t = lo; t < hi; t++) order[t] = merged[t];
        }
    }
    free(tree);
    free(order);
    free(merged);
}

long long count_chains(int n, const int* v, const int* p) {
    long long* left = (long long*)malloc(n * sizeof(long long));
    long long* right = (long long*)malloc(n * sizeof(long long));
    int* fv = (int*)malloc(n * sizeof(int));
    int* fp = (int*)malloc(n * sizeof(int));
    below(n, v, p, left);
    for (int i = 0; i < n; i++) {
        fv[i] = 100001 - v[n - 1 - i];
        fp[i] = 100001 - p[n - 1 - i];
    }
    below(n, fv, fp, right);
    long long total = 0;
    for (int j = 0; j < n; j++) total += left[j] * right[n - 1 - j];
    free(left);
    free(right);
    free(fv);
    free(fp);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* v = (int*)malloc(n * sizeof(int));
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &v[i], &p[i]);
    printf("%lld\n", count_chains(n, v, p));
    free(v);
    free(p);
    return 0;
}
