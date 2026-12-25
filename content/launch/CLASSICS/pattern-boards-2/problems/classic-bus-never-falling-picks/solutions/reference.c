#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int total = 0;
static int path[16];

static void grow(int start, int depth, int n, const int* a) {
    if (depth >= 2) {
        for (int i = 0; i < depth; i++) printf(i ? " %d" : "%d", path[i]);
        printf("\n");
        total++;
    }
    int used[19] = {0};
    for (int i = start; i < n; i++) {
        if (used[a[i] + 9] || (depth > 0 && a[i] < path[depth - 1])) continue;
        used[a[i] + 9] = 1;
        path[depth] = a[i];
        grow(i + 1, depth + 1, n, a);
    }
}

/* Print each different never-falling sequence of length 2 or more. Return how many. */
int list_rising(int n, const int* a) {
    grow(0, 0, n, a);
    return total;
}

int main(void) {
    int n, a[16];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    if (list_rising(n, a) == 0) printf("none\n");
    return 0;
}
