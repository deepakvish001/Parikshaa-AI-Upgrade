#include <stdio.h>
#include <stdlib.h>
#include <string.h>

enum { FULL = 0, SHORT = 1, BROKEN = 2 };

int state(int short_parts, int broken_parts) {
    if (broken_parts > 0 || short_parts > 1) return BROKEN;
    return short_parts == 1 ? FULL : SHORT;
}

/* parent[i] is the circle joined to circle i with a smaller number, for i = 2..n. */
int first_circles(int n, const int* parent) {
    int* shorts = (int*)calloc(n + 1, sizeof(int));
    int* broken = (int*)calloc(n + 1, sizeof(int));
    int* down = (int*)calloc(n + 1, sizeof(int));
    for (int v = n; v > 1; v--) {
        down[v] = state(shorts[v], broken[v]);
        shorts[parent[v]] += down[v] == SHORT;
        broken[parent[v]] += down[v] == BROKEN;
    }
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        int up = state(shorts[p] - (down[v] == SHORT), broken[p] - (down[v] == BROKEN));
        shorts[v] += up == SHORT;
        broken[v] += up == BROKEN;
    }
    int total = 0;
    for (int v = 1; v <= n; v++) total += broken[v] == 0;
    free(shorts);
    free(broken);
    free(down);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    printf("%d\n", first_circles(n, parent));
    free(parent);
    return 0;
}
