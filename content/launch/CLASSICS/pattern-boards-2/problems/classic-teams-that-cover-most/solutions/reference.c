#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int ways[1 << 17];

/* Returns the largest OR and writes the number of non-empty squads that reach it. */
int max_or_count(int n, const int* a, int* total) {
    ways[0] = 1;
    int top = 0;
    for (int i = 0; i < n; i++) {
        top |= a[i];
        for (int v = (1 << 17) - 1; v >= 0; v--)
            if (ways[v]) ways[v | a[i]] += ways[v];
    }
    *total = ways[top] - (top == 0 ? 1 : 0);
    return top;
}

int main(void) {
    int n, a[22], total;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int top = max_or_count(n, a, &total);
    printf("%d %d\n", top, total);
    return 0;
}
