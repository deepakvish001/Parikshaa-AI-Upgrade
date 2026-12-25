#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_earning(int n, int L, const int* need, const int* pay) {
    int* best = (int*)calloc(L + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        for (int x = need[i]; x <= L; x++) {
            if (best[x - need[i]] + pay[i] > best[x]) best[x] = best[x - need[i]] + pay[i];
        }
    }
    int answer = best[L];
    free(best);
    return answer;
}

int main(void) {
    int n, L, need[100], pay[100];
    if (scanf("%d %d", &n, &L) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &need[i], &pay[i]);
    printf("%d\n", best_earning(n, L, need, pay));
    return 0;
}
