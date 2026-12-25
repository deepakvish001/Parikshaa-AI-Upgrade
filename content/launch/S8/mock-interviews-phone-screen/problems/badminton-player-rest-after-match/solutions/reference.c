#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* fee[i] and rest[i] belong to tournament i in date order. Return the largest total. */
long long best_earning(int n, const int* fee, const int* rest) {
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = n - 1; i >= 0; i--) {
        int after = i + 1 + rest[i];
        if (after > n) after = n;
        long long play = fee[i] + best[after];
        best[i] = play > best[i + 1] ? play : best[i + 1];
    }
    long long answer = best[0];
    free(best);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* fee = (int*)malloc(n * sizeof(int));
    int* rest = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &fee[i]);
    for (int i = 0; i < n; i++) scanf("%d", &rest[i]);
    printf("%lld\n", best_earning(n, fee, rest));
    free(fee);
    free(rest);
    return 0;
}
