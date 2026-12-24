#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_crossings(const char* field, int lo, int hi) {
    int n = strlen(field);
    long long mod = 1000000007LL;
    long long* sums = (long long*)calloc(n + 1, sizeof(long long));
    sums[1] = 1;
    long long ways = 1;
    for (int i = 1; i < n; i++) {
        ways = 0;
        if (field[i] == '.' && i >= lo) ways = (sums[i - lo + 1] - sums[i - hi > 0 ? i - hi : 0] + mod) % mod;
        sums[i + 1] = (sums[i] + ways) % mod;
    }
    free(sums);
    return ways;
}

int main(void) {
    int lo, hi;
    static char field[100005];
    if (scanf("%d %d %100000s", &lo, &hi, field) != 3) return 0;
    printf("%lld\n", count_crossings(field, lo, hi));
    return 0;
}
