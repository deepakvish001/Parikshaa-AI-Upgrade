#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_readings(const char* s, long long lo, long long hi) {
    int n = strlen(s);
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        long long value = 0, power = 1, total = 0;
        for (int j = i - 1; j >= 0 && j >= i - 10; j--) {
            value += (s[j] - '0') * power;
            power *= 10;
            if (s[j] != '0' && value >= lo && value <= hi) total += ways[j];
        }
        ways[i] = total % 1000000007;
    }
    long long answer = ways[n];
    free(ways);
    return answer;
}

int main(void) {
    long long lo, hi;
    static char s[100005];
    if (scanf("%lld %lld %100000s", &lo, &hi, s) != 3) return 0;
    printf("%lld\n", count_readings(s, lo, hi));
    return 0;
}
