#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

double best_prize(int n, int* a, long long k) {
    qsort(a, n, sizeof(int), up);
    long long* suffix = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = n - 1; i >= 0; i--) suffix[i] = suffix[i + 1] + a[i];
    double value = (double)suffix[0] / n;
    long long left = k - 1;
    int c = 0;
    while (left > 0) {
        while (c < n && a[c] <= value) c++;
        if (c == n) break;
        double target = (double)suffix[c] / (n - c);
        long long steps = left;
        if (target > a[c] && c > 0) {
            double ratio = (target - a[c]) / (target - value);
            double need = ceil(log(ratio) / log1p(-(double)(n - c) / n));
            if (need < (double)left) steps = need < 1 ? 1 : (long long)need;
        }
        value = target - (target - value) * pow((double)c / n, (double)steps);
        left -= steps;
    }
    free(suffix);
    return value;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%.10f\n", best_prize(n, a, k));
    free(a);
    return 0;
}
