#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* n students, a club of k, of which d hold named posts. Returns the number of clubs modulo 1000000007. */
long long count_clubs(int n, int k, int d) {
    const long long mod = 1000000007LL;
    if (k > n) return 0;
    int free_count = n - d, plain = k - d;
    long long* row = (long long*)calloc(free_count + 1, sizeof(long long));
    row[0] = 1;
    for (int i = 1; i <= free_count; i++)
        for (int j = i; j > 0; j--) row[j] = (row[j] + row[j - 1]) % mod;
    long long ways = row[plain];
    for (int post = 0; post < d; post++) ways = ways * (n - post) % mod;
    free(row);
    return ways;
}

int main(void) {
    int n, k, d;
    if (scanf("%d %d %d", &n, &k, &d) != 3) return 0;
    printf("%lld\n", count_clubs(n, k, d));
    return 0;
}
