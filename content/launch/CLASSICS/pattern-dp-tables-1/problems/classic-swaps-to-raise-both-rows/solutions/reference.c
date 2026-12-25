#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the fewest swaps, or -1. */
int min_swaps(int n, const int* front, const int* back) {
    const int INF = 1000000000;
    int keep = 0, swapped = 1;
    for (int i = 1; i < n; i++) {
        int new_keep = INF, new_swap = INF;
        if (front[i] > front[i - 1] && back[i] > back[i - 1]) {
            new_keep = keep;
            new_swap = swapped + 1;
        }
        if (front[i] > back[i - 1] && back[i] > front[i - 1]) {
            if (swapped < new_keep) new_keep = swapped;
            if (keep + 1 < new_swap) new_swap = keep + 1;
        }
        keep = new_keep;
        swapped = new_swap;
    }
    int best = keep < swapped ? keep : swapped;
    return best < INF ? best : -1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* front = (int*)malloc(n * sizeof(int));
    int* back = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &front[i]);
    for (int i = 0; i < n; i++) scanf("%d", &back[i]);
    printf("%d\n", min_swaps(n, front, back));
    free(front);
    free(back);
    return 0;
}
