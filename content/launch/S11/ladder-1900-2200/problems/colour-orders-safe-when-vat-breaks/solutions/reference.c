#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* vats are masks below 2^k. Returns the number of safe orders. */
int safe_orders(int k, int n, const int* vats) {
    static int once[1 << 18], twice[1 << 18];
    int size = 1 << k;
    for (int i = 0; i < n; i++) {
        int v = vats[i];
        twice[v] |= once[v];
        once[v] |= v;
    }
    for (int j = 0; j < k; j++)
        for (int s = 0; s < size; s++) {
            if (!(s >> j & 1)) continue;
            int t = s ^ (1 << j);
            twice[s] |= twice[t] | (once[s] & once[t]);
            once[s] |= once[t];
        }
    int total = 0;
    for (int order = 1; order < size; order++)
        if (twice[order] == order) total++;
    return total;
}

int main(void) {
    static int vats[100000];
    int k, n;
    if (scanf("%d %d", &k, &n) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &vats[i]);
    printf("%d\n", safe_orders(k, n, vats));
    return 0;
}
