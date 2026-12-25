#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the k-th largest gcd for every k into answers. */
void kth_largest(int n, const int* a, int m, const int* b, int q, const long long* ks, int* answers) {
    int top = 1;
    for (int i = 0; i < n; i++) if (a[i] > top) top = a[i];
    for (int i = 0; i < m; i++) if (b[i] > top) top = b[i];
    int* inA = (int*)calloc(top + 1, sizeof(int));
    int* inB = (int*)calloc(top + 1, sizeof(int));
    for (int i = 0; i < n; i++) inA[a[i]]++;
    for (int i = 0; i < m; i++) inB[b[i]]++;
    long long* exact = (long long*)calloc(top + 1, sizeof(long long));
    long long* above = (long long*)calloc(top + 2, sizeof(long long));
    for (int d = top; d >= 1; d--) {
        long long fromA = 0, fromB = 0, bigger = 0;
        for (int v = d; v <= top; v += d) {
            fromA += inA[v];
            fromB += inB[v];
            bigger += exact[v];
        }
        exact[d] = fromA * fromB - bigger;
        above[d] = above[d + 1] + exact[d];
    }
    for (int i = 0; i < q; i++) {
        int low = 1, high = top;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (above[mid] >= ks[i]) low = mid;
            else high = mid - 1;
        }
        answers[i] = low;
    }
    free(inA);
    free(inB);
    free(exact);
    free(above);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    long long* ks = (long long*)malloc(q * sizeof(long long));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    for (int i = 0; i < q; i++) scanf("%lld", &ks[i]);
    kth_largest(n, a, m, b, q, ks, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
