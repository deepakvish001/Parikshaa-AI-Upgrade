#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the number of drops and the biggest drop. */
void biggest_drop(int n, const int* score, int* drops, int* best) {
    *drops = 0;
    *best = 0;
    for (int i = 1; i < n; i++) {
        int fall = score[i - 1] - score[i];
        if (fall > 0) {
            (*drops)++;
            if (fall > *best) *best = fall;
        }
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* score = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &score[i]);
    int drops, best;
    biggest_drop(n, score, &drops, &best);
    printf("%d %d\n", drops, best);
    free(score);
    return 0;
}
