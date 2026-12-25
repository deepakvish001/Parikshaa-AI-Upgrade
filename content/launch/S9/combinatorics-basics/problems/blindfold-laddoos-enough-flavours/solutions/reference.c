#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int down(const void* a, const void* b) {
    return *(const int*)b - *(const int*)a;
}

/* challenge j is (t[j], r[j]); write its answer into answers[j] */
void fewest_picks(int n, int* a, int q, const int* t, const int* r, long long* answers) {
    qsort(a, n, sizeof(int), down);
    long long* pre = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    for (int j = 0; j < q; j++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] >= r[j]) lo = mid + 1;
            else hi = mid;
        }
        if (lo < t[j]) answers[j] = -1;
        else answers[j] = pre[t[j] - 1] + (long long)(lo - t[j] + 1) * (r[j] - 1) + pre[n] - pre[lo] + 1;
    }
    free(pre);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* t = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &t[j], &r[j]);
    fewest_picks(n, a, q, t, r, answers);
    for (int j = 0; j < q; j++) printf("%lld\n", answers[j]);
    return 0;
}
