#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int trip_ways(const char* s, const char* t, int lo, int hi) {
    const long long mod = 1000000007;
    int n = strlen(s), m = strlen(t);
    long long* ways = (long long*)calloc(n, sizeof(long long));
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) ways[i] = s[i] == t[0];
    for (int k = 1; k < m; k++) {
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + ways[i];
        for (int i = 0; i < n; i++) {
            ways[i] = 0;
            if (i >= lo && s[i] == t[k]) ways[i] = (total[i - lo + 1] - total[i > hi ? i - hi : 0]) % mod;
        }
    }
    long long answer = 0;
    for (int i = 0; i < n; i++) answer = (answer + ways[i]) % mod;
    free(ways);
    free(total);
    return (int)answer;
}

int main(void) {
    int lo, hi;
    static char s[5100], t[300];
    if (scanf("%d %d %5099s %299s", &lo, &hi, s, t) != 4) return 0;
    printf("%d\n", trip_ways(s, t, lo, hi));
    return 0;
}
