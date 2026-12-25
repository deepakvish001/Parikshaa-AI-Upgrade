#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* returns the number of record days and writes the last one */
long long record_lows(long long N, long long m, long long a, long long b, long long* last_day) {
    long long reading = b, day = 0, total = 1;
    long long down = (m - a) % m, down_days = 1;
    long long up = m, up_days = 0;
    while (reading && down) {
        if (down <= reading) {
            long long times = reading / down, room = (N - 1 - day) / down_days;
            if (room < times) times = room;
            if (times == 0) break;
            day += times * down_days;
            reading -= times * down;
            total += times;
        } else if (down > up) {
            long long times = (down - reading + up - 1) / up, most = (down - 1) / up;
            if (most < times) times = most;
            down -= times * up;
            down_days += times * up_days;
        } else {
            long long times = (up - 1) / down;
            if (times == 0) break;
            up -= times * down;
            up_days += times * down_days;
        }
    }
    *last_day = day;
    return total;
}

int main(void) {
    int T;
    if (scanf("%d", &T) != 1) return 0;
    while (T--) {
        long long N, m, a, b, last;
        if (scanf("%lld %lld %lld %lld", &N, &m, &a, &b) != 4) break;
        long long total = record_lows(N, m, a, b, &last);
        printf("%lld %lld\n", total, last);
    }
    return 0;
}
