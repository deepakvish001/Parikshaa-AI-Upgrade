#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long cheapest_passes(const int* days, int n, const int* lengths, const int* prices, int k) {
    long long* money = (long long*)calloc(n + 1, sizeof(long long));
    int first[5] = {0};
    for (int i = 0; i < n; i++) {
        long long best = 1000000000000000000LL;
        for (int j = 0; j < k; j++) {
            while (days[first[j]] <= days[i] - lengths[j]) first[j]++;
            if (money[first[j]] + prices[j] < best) best = money[first[j]] + prices[j];
        }
        money[i + 1] = best;
    }
    long long answer = money[n];
    free(money);
    return answer;
}

int main(void) {
    int n, k, lengths[5], prices[5];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int j = 0; j < k; j++) scanf("%d %d", &lengths[j], &prices[j]);
    int* days = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &days[i]);
    printf("%lld\n", cheapest_passes(days, n, lengths, prices, k));
    free(days);
    return 0;
}
