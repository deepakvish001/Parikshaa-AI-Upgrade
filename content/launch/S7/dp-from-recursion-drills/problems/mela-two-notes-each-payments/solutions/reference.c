#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long pay_ways(int n, const int* values, int amount) {
    long long* ways = (long long*)calloc(amount + 1, sizeof(long long));
    ways[0] = 1;
    for (int i = 0; i < n; i++) {
        int v = values[i];
        for (int s = amount; s >= v; s--) {
            long long total = ways[s] + ways[s - v];
            if (s >= 2 * v) total += ways[s - 2 * v];
            ways[s] = total % 1000000007;
        }
    }
    long long answer = ways[amount];
    free(ways);
    return answer;
}

int main(void) {
    int n, amount;
    if (scanf("%d %d", &n, &amount) != 2) return 0;
    int* values = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &values[i]);
    printf("%lld\n", pay_ways(n, values, amount));
    free(values);
    return 0;
}
