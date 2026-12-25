#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* entry j is (e[4j], e[4j+1], e[4j+2], e[4j+3]). Writes the answers to the kind 2 entries, returns how many. */
int interest_due(int n, const int* e, long long* res) {
    const int top = 100000;
    long long* sumW = (long long*)calloc(top + 1, sizeof(long long));
    long long* sumWD = (long long*)calloc(top + 1, sizeof(long long));
    long long* got = (long long*)calloc(n, sizeof(long long));
    int* order = (int*)malloc(n * sizeof(int));
    int* merged = (int*)malloc(n * sizeof(int));
    int* used = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = i;
    for (int width = 1; width < n; width *= 2) {
        for (int lo = 0; lo + width < n; lo += 2 * width) {
            int mid = lo + width, hi = lo + 2 * width < n ? lo + 2 * width : n;
            int i = lo, out = lo, usedCount = 0;
            for (int q = mid; q < hi; q++) {
                int j = order[q];
                while (i < mid && e[4 * order[i] + 1] <= e[4 * j + 1]) {
                    const int* x = e + 4 * order[i];
                    merged[out++] = order[i++];
                    if (x[0] != 1) continue;
                    used[usedCount++] = x[2];
                    for (int k = x[2]; k <= top; k += k & -k) {
                        sumW[k] += x[3];
                        sumWD[k] += (long long)x[3] * x[1];
                    }
                }
                merged[out++] = j;
                if (e[4 * j] != 2) continue;
                long long a = 0, b = 0;
                for (int k = e[4 * j + 3]; k > 0; k &= k - 1) { a += sumW[k]; b += sumWD[k]; }
                for (int k = e[4 * j + 2] - 1; k > 0; k &= k - 1) { a -= sumW[k]; b -= sumWD[k]; }
                got[j] += e[4 * j + 1] * a - b;
            }
            for (int t = 0; t < usedCount; t++)
                for (int k = used[t]; k <= top && sumW[k]; k += k & -k) { sumW[k] = 0; sumWD[k] = 0; }
            while (i < mid) merged[out++] = order[i++];
            for (int t = lo; t < hi; t++) order[t] = merged[t];
        }
    }
    int count_res = 0;
    for (int i = 0; i < n; i++)
        if (e[4 * i] == 2) res[count_res++] = got[i];
    free(sumW);
    free(sumWD);
    free(got);
    free(order);
    free(merged);
    free(used);
    return count_res;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* e = (int*)malloc(4 * q * sizeof(int));
    long long* res = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < 4 * q; i++) scanf("%d", &e[i]);
    int m = interest_due(q, e, res);
    for (int i = 0; i < m; i++) printf("%lld\n", res[i]);
    free(e);
    free(res);
    return 0;
}
