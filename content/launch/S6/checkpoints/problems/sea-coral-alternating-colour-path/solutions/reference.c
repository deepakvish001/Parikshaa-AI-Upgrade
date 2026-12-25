#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* bud i has colour[i - 1]; parent[i] is the parent of bud i. */
int longest_swim(int n, const char* colour, const int* parent) {
    int* down = (int*)malloc((n + 1) * sizeof(int));
    int best = 1;
    for (int i = 1; i <= n; i++) down[i] = 1;
    for (int i = n; i > 1; i--) {
        int p = parent[i];
        if (colour[i - 1] != colour[p - 1]) {
            if (down[p] + down[i] > best) best = down[p] + down[i];
            if (down[i] + 1 > down[p]) down[p] = down[i] + 1;
        }
    }
    free(down);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char* colour = (char*)malloc(n + 1);
    scanf("%s", colour);
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    printf("%d\n", longest_swim(n, colour, parent));
    return 0;
}
