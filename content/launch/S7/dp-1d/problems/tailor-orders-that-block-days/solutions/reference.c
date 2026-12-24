#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_pay(int n, const int* need, const int* pay) {
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = n - 1; i >= 0; i--) {
        best[i] = best[i + 1];
        if (i + need[i] <= n && pay[i] + best[i + need[i]] > best[i]) best[i] = pay[i] + best[i + need[i]];
    }
    long long answer = best[0];
    free(best);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* need = (int*)malloc(n * sizeof(int));
    int* pay = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &need[i]);
    for (int i = 0; i < n; i++) scanf("%d", &pay[i]);
    printf("%lld\n", best_pay(n, need, pay));
    free(need);
    free(pay);
    return 0;
}
