#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_load(int n, int W, const int* weight, const int* price) {
    int* best = (int*)calloc(W + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        for (int room = W; room >= weight[i]; room--) {
            if (best[room - weight[i]] + price[i] > best[room]) best[room] = best[room - weight[i]] + price[i];
        }
    }
    int answer = best[W];
    free(best);
    return answer;
}

int main(void) {
    int n, W, weight[100], price[100];
    if (scanf("%d %d", &n, &W) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &weight[i], &price[i]);
    printf("%d\n", best_load(n, W, weight, price));
    return 0;
}
