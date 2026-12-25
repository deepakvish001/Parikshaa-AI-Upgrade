#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_bundles(const char* s, int D) {
    static long long bucket[800010];
    const long long MOD = 1000000007;
    int n = strlen(s);
    int offset = 2 * n + 2, size = 4 * n + 5;
    bucket[offset] = 1;
    int total = offset;
    long long window = 1, ways = 1;
    for (int i = 0; i < n; i++) {
        if (s[i] == 'C') {
            total++;
            window += (total + D < size ? bucket[total + D] : 0) - (total - D - 1 >= 0 ? bucket[total - D - 1] : 0);
        } else {
            total--;
            window += (total - D >= 0 ? bucket[total - D] : 0) - (total + D + 1 < size ? bucket[total + D + 1] : 0);
        }
        window = (window % MOD + MOD) % MOD;
        ways = window;
        bucket[total] = (bucket[total] + ways) % MOD;
        window += ways;
    }
    return (int)ways;
}

int main(void) {
    static char s[200005];
    int n, D;
    if (scanf("%d %d %200000s", &n, &D, s) != 3) return 0;
    printf("%d\n", count_bundles(s, D));
    return 0;
}
