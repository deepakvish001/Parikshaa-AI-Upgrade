#include <stdio.h>
#include <stdlib.h>

/* Widen to long long before taking the absolute value: llabs((long long)x). */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int best_i = 0, best = 0;
    long long best_abs = -1;
    for (int i = 0; i < n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        long long a = llabs((long long)x);
        if (a > best_abs) {
            best_i = i + 1;
            best = x;
            best_abs = a;
        }
    }
    printf("%d %d %lld\n", best_i, best, best_abs);
    return 0;
}
