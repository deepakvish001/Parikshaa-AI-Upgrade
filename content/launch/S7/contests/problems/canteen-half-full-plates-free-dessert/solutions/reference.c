#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int smallest_bill(const int* h, const int* f, int n, int k, int t) {
    static int fewest[100001];
    int total = 0;
    for (int i = 0; i < n; i++) total += f[i];
    for (int s = 0; s <= total; s++) fewest[s] = 1000;
    fewest[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int s = total; s >= 0; s--) {
            int best = 1000;
            if (s >= h[i]) best = fewest[s - h[i]];
            if (s >= f[i] && fewest[s - f[i]] + 1 < best) best = fewest[s - f[i]] + 1;
            fewest[s] = best;
        }
    }
    for (int s = t; s <= total; s++)
        if (fewest[s] <= k) return s;
    return -1;
}

int main(void) {
    int n, k, t;
    int h[100], f[100];
    if (scanf("%d %d %d", &n, &k, &t) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &h[i], &f[i]);
    printf("%d\n", smallest_bill(h, f, n, k, t));
    return 0;
}
