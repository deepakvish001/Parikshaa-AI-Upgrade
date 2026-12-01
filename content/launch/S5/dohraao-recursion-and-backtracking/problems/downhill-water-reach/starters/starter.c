#include <stdio.h>
#include <stdlib.h>

/* Tanks are 1..n; parent[v] is the tank above v in the pipe tree, 0 for the main tank.
   Store the largest reach in *best and the sum of all reaches in *total (it can pass 2^31).
   The tree can be 10^5 tanks deep. */
void water_reach(int n, const int *parent, long long *best, long long *total) {
    /* TODO: your code here */
    *best = 0;
    *total = 0;
}

int main(void) {
    /* read the input, solve, print */
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *parent = malloc(sizeof(int) * (n + 1));
    for (int v = 1; v <= n; v++) scanf("%d", &parent[v]);
    long long best, total;
    water_reach(n, parent, &best, &total);
    printf("%lld %lld\n", best, total);
    free(parent);
    return 0;
}
