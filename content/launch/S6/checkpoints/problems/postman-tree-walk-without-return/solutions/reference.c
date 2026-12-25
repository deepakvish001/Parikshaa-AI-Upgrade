#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* up[i] for i = 2..n; letters holds k house numbers. */
int shortest_walk(int n, const int* up, int k, const int* letters) {
    int* depth = (int*)calloc(n + 1, sizeof(int));
    char* needed = (char*)calloc(n + 1, 1);
    for (int i = 2; i <= n; i++) depth[i] = depth[up[i]] + 1;
    int deepest = 0;
    for (int i = 0; i < k; i++) {
        needed[letters[i]] = 1;
        if (depth[letters[i]] > deepest) deepest = depth[letters[i]];
    }
    int lanes = 0;
    for (int v = n; v >= 2; v--)
        if (needed[v]) {
            needed[up[v]] = 1;
            lanes++;
        }
    free(depth);
    free(needed);
    return 2 * lanes - deepest;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* letters = (int*)calloc(k, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    for (int i = 0; i < k; i++) scanf("%d", &letters[i]);
    printf("%d\n", shortest_walk(n, up, k, letters));
    return 0;
}
