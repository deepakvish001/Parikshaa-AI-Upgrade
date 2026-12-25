#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest remainder and writes the position (from 1). */
long long best_delete(const char* s, long long k, int* position) {
    int n = (int)strlen(s);
    long long* suf = (long long*)calloc(n + 1, sizeof(long long));
    long long* power = (long long*)calloc(n + 1, sizeof(long long));
    power[0] = 1 % k;
    for (int i = n - 1; i >= 0; i--) {
        int length = n - 1 - i;
        suf[i] = ((s[i] - '0') * power[length] + suf[i + 1]) % k;
        power[length + 1] = power[length] * 10 % k;
    }
    long long best = k, pre = 0;
    for (int i = 0; i < n; i++) {
        long long value = (pre * power[n - 1 - i] + suf[i + 1]) % k;
        if (value < best) {
            best = value;
            *position = i + 1;
        }
        pre = (pre * 10 + (s[i] - '0')) % k;
    }
    free(suf);
    free(power);
    return best;
}

int main(void) {
    static char s[200005];
    long long k;
    if (scanf("%200003s %lld", s, &k) != 2) return 0;
    int position = 0;
    long long value = best_delete(s, k, &position);
    printf("%lld %d\n", value, position);
    return 0;
}
