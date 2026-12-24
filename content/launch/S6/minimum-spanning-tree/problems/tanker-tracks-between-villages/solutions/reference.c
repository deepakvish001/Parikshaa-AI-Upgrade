#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* x[i], y[i] is the point of village i. Return the smallest total cost. */
long long track_cost(int n, const int* x, const int* y) {
    int* best = (int*)malloc(n * sizeof(int));
    char* done = (char*)calloc(n, 1);
    for (int i = 0; i < n; i++) best[i] = 1000000000;
    best[0] = 0;
    long long total = 0;
    for (int step = 0; step < n; step++) {
        int near = -1;
        for (int i = 0; i < n; i++)
            if (!done[i] && (near < 0 || best[i] < best[near])) near = i;
        total += best[near];
        done[near] = 1;
        for (int i = 0; i < n; i++) {
            if (done[i]) continue;
            int dx = abs(x[i] - x[near]), dy = abs(y[i] - y[near]);
            int d = dx > dy ? dx : dy;
            if (d < best[i]) best[i] = d;
        }
    }
    free(best);
    free(done);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%lld\n", track_cost(n, x, y));
    free(x);
    free(y);
    return 0;
}
