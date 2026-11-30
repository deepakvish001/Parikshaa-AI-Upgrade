#include <stdio.h>

int main(void) {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;
    long long best_x = a;
    int best_s = -1;
    for (long long x = a; x <= b; x++) {
        long long v = x;
        int s = 0;
        while (v != 1) {
            if (v % 2 == 0) v /= 2;
            else v = 3 * v + 1;
            s++;
        }
        if (s > best_s) {
            best_x = x;
            best_s = s;
        }
    }
    printf("%lld %d\n", best_x, best_s);
    return 0;
}
