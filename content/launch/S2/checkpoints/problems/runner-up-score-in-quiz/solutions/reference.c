#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the runner-up score and writes how many students have it. */
int runner_up(int n, const int* score, int* many) {
    int top = -1, second = -1, count = 0, top_count = 0;
    for (int i = 0; i < n; i++) {
        int x = score[i];
        if (x > top) {
            second = top;
            count = top_count;
            top = x;
            top_count = 1;
        } else if (x == top) {
            top_count++;
        } else if (x > second) {
            second = x;
            count = 1;
        } else if (x == second) {
            count++;
        }
    }
    *many = second == -1 ? 0 : count;
    return second;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* score = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &score[i]);
    int many;
    int second = runner_up(n, score, &many);
    printf("%d %d\n", second, many);
    free(score);
    return 0;
}
