#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int full_bands(int m, const int* p, int n) {
    int have[101] = {0};
    for (int i = 0; i < n; i++) have[p[i]]++;
    int best = have[1];
    for (int k = 2; k <= m; k++)
        if (have[k] < best) best = have[k];
    return best;
}

int main(void) {
    int n, m;
    static int p[100005];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    printf("%d\n", full_bands(m, p, n));
    return 0;
}
