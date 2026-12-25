#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int split_ways(const char* s, int lo, int hi) {
    int n = strlen(s);
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        long long total = 0;
        int value = 0, power = 1;
        for (int len = 1; len <= 3 && len <= i; len++) {
            value += (s[i - len] - '0') * power;
            power *= 10;
            if (s[i - len] != '0' && value >= lo && value <= hi) total += ways[i - len];
        }
        ways[i] = total % 1000000007;
    }
    int answer = ways[n];
    free(ways);
    return answer;
}

int main(void) {
    static char s[100005];
    int lo, hi;
    if (scanf("%100004s %d %d", s, &lo, &hi) != 3) return 0;
    printf("%d\n", split_ways(s, lo, hi));
    return 0;
}
