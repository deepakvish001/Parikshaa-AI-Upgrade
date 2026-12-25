#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger(int a, int b) { return a > b ? a : b; }

/* parent[i] for i = 2..n, height[i] for i = 1..n. */
int summit_trek(int n, const int* parent, const int* height) {
    int* fall = (int*)calloc(n + 1, sizeof(int));
    int* hill = (int*)calloc(n + 1, sizeof(int));
    int best = 1;
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        int down = height[v] < height[p] ? fall[v] + 1 : 0;
        int arm = height[v] > height[p] ? hill[v] + 1 : down;
        best = larger(best, larger(1 + down + hill[p], 1 + arm + fall[p]));
        fall[p] = larger(fall[p], down);
        hill[p] = larger(hill[p], arm);
    }
    for (int v = 1; v <= n; v++) best = larger(best, 1 + hill[v]);
    free(fall);
    free(hill);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* height = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &height[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    printf("%d\n", summit_trek(n, parent, height));
    free(height);
    free(parent);
    return 0;
}
