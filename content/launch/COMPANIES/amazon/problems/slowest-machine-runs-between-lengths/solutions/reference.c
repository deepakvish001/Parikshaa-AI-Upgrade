#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long tri(long long m) {
    return m > 0 ? m * (m + 1) / 2 : 0;
}

long long up_to(long long left, long long right, long long k) {
    return tri(k) - tri(k - left) - tri(k - right) + tri(k - left - right);
}

long long total_speed(const int *a, int n, int lo, int hi) {
    int *st = malloc((n + 1) * sizeof(int));
    int top = 0;
    long long total = 0;
    for (int i = 0; i <= n; i++) {
        while (top > 0 && (i == n || a[st[top - 1]] >= a[i])) {
            int j = st[--top];
            int left = j - (top == 0 ? -1 : st[top - 1]);
            int right = i - j;
            long long ways = up_to(left, right, hi) - up_to(left, right, lo - 1);
            total += a[j] * ways;
        }
        st[top++] = i;
    }
    free(st);
    return total;
}

int main(void) {
    int n, lo, hi;
    if (scanf("%d %d %d", &n, &lo, &hi) != 3) return 0;
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    printf("%lld\n", total_speed(a, n, lo, hi));
    free(a);
    return 0;
}
