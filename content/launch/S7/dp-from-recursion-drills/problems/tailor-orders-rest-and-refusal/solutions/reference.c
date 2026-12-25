#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_balance(int n, const int* pay, const int* penalty, const int* rest) {
    int* best = (int*)calloc(n + 1, sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        int after = i + rest[i] + 1 < n ? i + rest[i] + 1 : n;
        int take = pay[i] + best[after];
        int skip = best[i + 1] - penalty[i];
        best[i] = take > skip ? take : skip;
    }
    int answer = best[0];
    free(best);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* pay = (int*)malloc(sizeof(int) * n);
    int* penalty = (int*)malloc(sizeof(int) * n);
    int* rest = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d %d %d", &pay[i], &penalty[i], &rest[i]);
    printf("%d\n", best_balance(n, pay, penalty, rest));
    free(pay);
    free(penalty);
    free(rest);
    return 0;
}
