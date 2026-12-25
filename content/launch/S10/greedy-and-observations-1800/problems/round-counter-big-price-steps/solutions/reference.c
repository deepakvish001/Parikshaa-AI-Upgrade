#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return a > b ? 1 : a < b ? -1 : 0;
}

/* fills order and returns the number of jumps */
int big_steps(int n, long long D, long long* a, long long* order) {
    qsort(a, n, sizeof(long long), up);
    int most = 0, left = 0;
    for (int right = 0; right < n; right++) {
        while (a[right] - a[left] >= D) left++;
        if (right - left + 1 > most) most = right - left + 1;
    }
    int at = 0;
    for (int r = 0; r < most; r++)
        for (int i = r; i < n; i += most) order[at++] = a[i];
    return n - most;
}

int main(void) {
    int n;
    long long D;
    if (scanf("%d %lld", &n, &D) != 2) return 0;
    long long* p = (long long*)malloc(n * sizeof(long long));
    long long* order = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    printf("%d\n", big_steps(n, D, p, order));
    for (int i = 0; i < n; i++) printf("%lld%c", order[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
