#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h[1..n]; par[i] is the older neighbour of village i >= 2. Returns the roads and writes the routes. */
int seesaw_drive(int n, const int* h, const int* par, long long* routes) {
    int* length[2];
    long long* count[2];
    for (int s = 0; s < 2; s++) {
        length[s] = (int*)calloc(n + 1, sizeof(int));
        count[s] = (long long*)calloc(n + 1, sizeof(long long));
        for (int i = 0; i <= n; i++) count[s][i] = 1;
    }
    int best = 0;
    long long ways = 0;
    for (int c = n; c >= 2; c--) {
        int p = par[c];
        if (h[c] == h[p]) continue;
        int side = h[c] > h[p] ? 1 : 0;
        int arm = 1 + length[1 - side][c];
        long long num = count[1 - side][c];
        int have = length[side][p];
        long long old = count[side][p];
        int total = have + arm;
        if (total > best) {
            best = total;
            ways = old * num;
        } else if (total == best) {
            ways += old * num;
        }
        if (arm > have) {
            length[side][p] = arm;
            count[side][p] = num;
        } else if (arm == have) {
            count[side][p] = old + num;
        }
    }
    *routes = best == 0 ? n : ways;
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* h = (int*)calloc(n + 1, sizeof(int));
    int* par = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &h[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &par[i]);
    long long routes;
    int roads = seesaw_drive(n, h, par, &routes);
    printf("%d %lld\n", roads, routes);
    return 0;
}
