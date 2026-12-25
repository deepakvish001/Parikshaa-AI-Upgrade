#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_earning(int n, int a, int b, int c, int d, const int* v) {
    long long low = -1000000000000000000LL;
    long long* pre = (long long*)calloc(n + 1, sizeof(long long));
    long long* work = (long long*)calloc(n + 1, sizeof(long long));
    long long* rest = (long long*)calloc(n + 1, sizeof(long long));
    int* qr = (int*)malloc((n + 1) * sizeof(int));
    int* qw = (int*)malloc((n + 1) * sizeof(int));
    int hr = 0, tr = 0, hw = 0, tw = 0;
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + v[i];
    for (int i = 1; i <= n; i++) work[i] = rest[i] = low;
    for (int i = 1; i <= n; i++) {
        int j = i - a;
        if (j >= 0 && rest[j] > low) {
            while (tr > hr && rest[qr[tr - 1]] - pre[qr[tr - 1]] <= rest[j] - pre[j]) tr--;
            qr[tr++] = j;
        }
        while (tr > hr && qr[hr] < i - b) hr++;
        j = i - c;
        if (j >= 0 && work[j] > low) {
            while (tw > hw && work[qw[tw - 1]] <= work[j]) tw--;
            qw[tw++] = j;
        }
        while (tw > hw && qw[hw] < i - d) hw++;
        if (tr > hr) work[i] = rest[qr[hr]] - pre[qr[hr]] + pre[i];
        if (tw > hw) rest[i] = work[qw[hw]];
    }
    long long best = work[n] > rest[n] ? work[n] : rest[n];
    free(pre); free(work); free(rest); free(qr); free(qw);
    return best > -1 ? best : -1;
}

int main(void) {
    int n, a, b, c, d;
    if (scanf("%d %d %d %d %d", &n, &a, &b, &c, &d) != 5) return 0;
    int* v = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%lld\n", best_earning(n, a, b, c, d, v));
    free(v);
    return 0;
}
