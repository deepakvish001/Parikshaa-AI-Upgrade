#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long min_second(long long a, long long B, long long p, int e) {
    long long step = 1;
    for (int i = 0; i < e; i++) step *= p;
    for (long long m = a; m % p == 0; m /= p) step *= p;
    long long upper = B + step, limit = upper > a ? upper : a;
    long long best[186], found[186];
    int size = 6 * (e + 1);
    for (int s = 0; s < size; s++) best[s] = -1;
    best[1] = 0;
    for (long long place = 1;;) {
        long long x = a / place % p, y = B / place % p;
        for (int s = 0; s < size; s++) found[s] = -1;
        for (int s = 0; s < size; s++) {
            long long low = best[s];
            if (low < 0) continue;
            int side = s % 3, count = s / 3 % (e + 1), carry = s / 3 / (e + 1);
            long long need = p - x - carry > 0 ? p - x - carry : 0;
            long long digits[3] = {0, need, y};
            for (int i = 0; i < 3; i++) {
                long long d = digits[i];
                if (d >= p || d > (upper - low) / place) continue;
                long long value = low + d * place;
                int out = x + d + carry >= p;
                int new_side = d == y ? side : (d > y ? 2 : 0);
                int total = count + out < e ? count + out : e;
                int key = (out * (e + 1) + total) * 3 + new_side;
                if (found[key] < 0 || value < found[key]) found[key] = value;
            }
        }
        for (int s = 0; s < size; s++) best[s] = found[s];
        if (place > limit / p) break;
        place *= p;
    }
    long long answer = -1;
    for (int carry = 0; carry < 2; carry++) {
        for (int side = 1; side < 3; side++) {
            long long v = best[(carry * (e + 1) + e) * 3 + side];
            if (v >= 0 && (answer < 0 || v < answer)) answer = v;
        }
    }
    return answer;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, B, p;
        int e;
        if (scanf("%lld %lld %lld %d", &a, &B, &p, &e) != 4) return 0;
        printf("%lld\n", min_second(a, B, p, e));
    }
    return 0;
}
