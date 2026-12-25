#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_plans(int n, int g, int p, const int* needs, const int* earns) {
    const int mod = 1000000007;
    int* ways = (int*)calloc((size_t)(g + 1) * (p + 1), sizeof(int));
    int width = p + 1;
    ways[0] = 1;
    for (int k = 0; k < n; k++) {
        int need = needs[k], earn = earns[k];
        for (int w = g; w >= need; w--) {
            for (int q = 0; q <= p; q++) {
                int t = q + earn < p ? q + earn : p;
                int* to = &ways[w * width + t];
                *to = (*to + ways[(w - need) * width + q]) % mod;
            }
        }
    }
    int total = 0;
    for (int w = 0; w <= g; w++) total = (total + ways[w * width + p]) % mod;
    free(ways);
    return total;
}

int main(void) {
    int n, g, p;
    if (scanf("%d %d %d", &n, &g, &p) != 3) return 0;
    int needs[100], earns[100];
    for (int i = 0; i < n; i++) scanf("%d", &needs[i]);
    for (int i = 0; i < n; i++) scanf("%d", &earns[i]);
    printf("%d\n", count_plans(n, g, p, needs, earns));
    return 0;
}
