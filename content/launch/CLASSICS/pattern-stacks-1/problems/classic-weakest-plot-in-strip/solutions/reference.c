#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* moisture[i] is the moisture of plot i. Write the best score for width k into answer[k - 1]. */
void best_strips(int n, const int* moisture, int* answer) {
    int* best = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    int top = 0;
    for (int i = 0; i <= n; i++) {
        int now = i < n ? moisture[i] : 0;
        while (top > 0 && moisture[stack[top - 1]] >= now) {
            int plot = stack[--top];
            int left = top == 0 ? -1 : stack[top - 1];
            int width = i - left - 1;
            if (moisture[plot] > best[width]) best[width] = moisture[plot];
        }
        if (i < n) stack[top++] = i;
    }
    for (int width = n - 1; width >= 1; width--)
        if (best[width + 1] > best[width]) best[width] = best[width + 1];
    for (int i = 0; i < n; i++) answer[i] = best[i + 1];
    free(best);
    free(stack);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* moisture = (int*)malloc(n * sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &moisture[i]);
    best_strips(n, moisture, answer);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", answer[i]);
    printf("\n");
    free(moisture);
    free(answer);
    return 0;
}
