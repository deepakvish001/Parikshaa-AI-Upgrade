#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Tanks are 1..n, root 1, a missing child is 0. Return the number of tanks. */
int longest_route(int n, long long d, const long long* height, const int* left, const int* right) {
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* down = (int*)calloc(n + 1, sizeof(int));
    int best = 1;
    for (int u = n; u >= 1; u--) {
        up[u] = 1;
        down[u] = 1;
        for (int side = 0; side < 2; side++) {
            int child = side ? right[u] : left[u];
            if (!child) continue;
            long long step = height[child] - height[u];
            if (step >= 1 && step <= d) {
                if (up[child] + 1 > up[u]) up[u] = up[child] + 1;
            } else if (-step >= 1 && -step <= d) {
                if (down[child] + 1 > down[u]) down[u] = down[child] + 1;
            }
        }
        if (up[u] + down[u] - 1 > best) best = up[u] + down[u] - 1;
    }
    free(up);
    free(down);
    return best;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long* height = (long long*)calloc(n + 1, sizeof(long long));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%lld %d %d", &height[i], &left[i], &right[i]);
    printf("%d\n", longest_route(n, d, height, left, right));
    return 0;
}
