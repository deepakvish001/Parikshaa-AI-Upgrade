#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
/* Return the number of safe squads modulo 998244353. The array may be reordered. */
int count_squads(int* speed, int n, long long limit) {
    const long long MOD = 998244353;
    qsort(speed, n, sizeof(int), by_value);
    long long* power = (long long*)malloc(sizeof(long long) * n);
    power[0] = 1;
    for (int k = 1; k < n; k++) power[k] = power[k - 1] * 2 % MOD;
    int i = 0, j = n - 1;
    long long total = 0;
    while (i <= j) {
        if ((long long)speed[i] + speed[j] <= limit) {
            total = (total + power[j - i]) % MOD;
            i++;
        } else {
            j--;
        }
    }
    free(power);
    return (int)total;
}

int main(void) {
    int n;
    long long limit;
    if (scanf("%d %lld", &n, &limit) != 2) return 0;
    int* speed = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &speed[i]);
    printf("%d\n", count_squads(speed, n, limit));
    free(speed);
    return 0;
}
