#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int STEP[10] = {4, 5, 2, 3, 3, 1, 5, 4, 1, 2};

static long long up_to(long long m) {
    long long total = 0;
    for (long long place = 1; place <= m; place *= 10) {
        long long moves = m / place;
        total += moves / 10 * 30;
        for (int d = 0; d < moves % 10; d++) total += STEP[d];
        if (place > 1) total -= STEP[0] - 2;
    }
    return total;
}

/* Return the number of bar changes while the board counts from a up to b. */
long long board_clicks(long long a, long long b) {
    return up_to(b) - up_to(a);
}

int main(void) {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;
    printf("%lld\n", board_clicks(a, b));
    return 0;
}
