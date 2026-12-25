#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long fewest_moves(int n, const long long* a, const long long* b) {
    long long* steps = (long long*)malloc(n * sizeof(long long));
    long long run = 0, total = 0;
    for (int i = 0; i < n; i++) {
        run += b[i] - a[i];
        steps[i] = run;
        total += run;
    }
    if (run != 0 || total % n != 0) {
        free(steps);
        return -1;
    }
    long long first = -(total / n), x = 0, sum = 0, low = 0;
    for (int i = 0; i < n; i++) {
        sum += x;
        if (x < low) low = x;
        x += first + steps[i];
    }
    free(steps);
    return sum - n * low;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    printf("%lld\n", fewest_moves(n, a, b));
    free(a);
    free(b);
    return 0;
}
