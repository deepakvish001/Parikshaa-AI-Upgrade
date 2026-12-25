#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the row and the seat of the student with token k. */
void find_seat(long long a, long long b, long long k, long long* row, long long* seat) {
    long long full = (k - 1) / (a + b);
    long long rest = (k - 1) % (a + b);
    if (rest < a) {
        *row = 2 * full + 1;
        *seat = rest + 1;
    } else {
        *row = 2 * full + 2;
        *seat = b - (rest - a);
    }
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, k, row, seat;
        if (scanf("%lld %lld %lld", &a, &b, &k) != 3) return 0;
        find_seat(a, b, k, &row, &seat);
        printf("%lld %lld\n", row, seat);
    }
    return 0;
}
