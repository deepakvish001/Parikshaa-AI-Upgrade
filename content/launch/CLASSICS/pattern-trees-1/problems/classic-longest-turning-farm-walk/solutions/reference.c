#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* left[i] and right[i] are the junctions below i, 0 for none. Return the number of steps. */
int longest_zigzag(int n, const int* left, const int* right) {
    int* came = (int*)calloc(n + 1, sizeof(int));
    int* run = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int size = 0, best = 0;
    order[size++] = 1;
    for (int i = 0; i < size; i++) {
        int node = order[i];
        for (int side = 1; side <= 2; side++) {
            int child = side == 1 ? left[node] : right[node];
            if (child) {
                came[child] = side;
                run[child] = came[node] == side ? 1 : run[node] + 1;
                if (run[child] > best) best = run[child];
                order[size++] = child;
            }
        }
    }
    free(came);
    free(run);
    free(order);
    return best;
}

static int lc[60001], rc[60001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++)
        if (scanf("%d %d", &lc[i], &rc[i]) != 2) return 0;
    printf("%d\n", longest_zigzag(n, lc, rc));
    return 0;
}
