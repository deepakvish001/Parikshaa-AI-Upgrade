#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_earning(int n, int M, const int* setup, const int* cook, const int* pay) {
    int* best = (int*)calloc(M + 1, sizeof(int));
    int* use = (int*)malloc((M + 1) * sizeof(int));
    for (int i = 0; i < n; i++) {
        int s = setup[i], t = cook[i];
        for (int time = 0; time <= M; time++) use[time] = -1;
        for (int time = t; time <= M; time++) {
            int top = use[time - t];
            if (time >= s + t && best[time - s - t] > top) top = best[time - s - t];
            if (top >= 0) use[time] = top + pay[i];
        }
        for (int time = 0; time <= M; time++) if (use[time] > best[time]) best[time] = use[time];
    }
    int answer = best[M];
    free(best);
    free(use);
    return answer;
}

int main(void) {
    int n, M, setup[100], cook[100], pay[100];
    if (scanf("%d %d", &n, &M) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &setup[i], &cook[i], &pay[i]);
    printf("%d\n", best_earning(n, M, setup, cook, pay));
    return 0;
}
