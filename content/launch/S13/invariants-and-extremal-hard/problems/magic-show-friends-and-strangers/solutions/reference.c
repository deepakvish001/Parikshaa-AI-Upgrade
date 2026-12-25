#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Pair i is (us[i], vs[i]), members are 1..n. Returns the fewest friend pairs. */
int fewest_pairs(int n, int k, int m, const int* us, const int* vs) {
    char* odd = (char*)calloc(n + 1, 1);
    for (int i = 0; i < m; i++) {
        odd[us[i]] ^= 1;
        odd[vs[i]] ^= 1;
    }
    int half = 0;
    for (int v = 1; v <= n; v++) half += odd[v];
    half /= 2;
    free(odd);
    if (k % 4 == 2) return 0;
    if (k % 4 == 0) return m % 2;
    if (k % 4 == 3 || (m - half) % 2 == 0) return half;
    return half > 0 ? half + 1 : 3;
}

int main(void) {
    int T;
    static int us[60005], vs[60005];
    if (scanf("%d", &T) != 1) return 0;
    while (T--) {
        int n, k, m;
        scanf("%d %d %d", &n, &k, &m);
        for (int i = 0; i < m; i++) scanf("%d %d", &us[i], &vs[i]);
        printf("%d\n", fewest_pairs(n, k, m, us, vs));
    }
    return 0;
}
