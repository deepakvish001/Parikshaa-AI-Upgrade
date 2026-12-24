#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_profit(int n, const int* earn, int L, int g, int c) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        total[i] = total[i - 1] + earn[i - 1];
        best[i] = best[i - 1];
        if (i >= L) {
            long long job = total[i] - total[i - L] - c + best[i - L - g > 0 ? i - L - g : 0];
            if (job > best[i]) best[i] = job;
        }
    }
    long long answer = best[n];
    free(total);
    free(best);
    return answer;
}

int main(void) {
    int n, L, g, c;
    if (scanf("%d %d %d %d", &n, &L, &g, &c) != 4) return 0;
    int* earn = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &earn[i]);
    printf("%lld\n", best_profit(n, earn, L, g, c));
    free(earn);
    return 0;
}
