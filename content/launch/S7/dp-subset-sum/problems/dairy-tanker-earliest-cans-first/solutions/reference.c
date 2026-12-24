#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the can numbers of the first set in dictionary order that totals t into chosen and returns how many. */
int pick_cans(int n, int t, const int* v, int* chosen) {
    static char can[201][20001];
    can[n][0] = 1;
    for (int i = n - 1; i >= 0; i--) {
        for (int s = 0; s <= t; s++) can[i][s] = can[i + 1][s] || (s >= v[i] && can[i + 1][s - v[i]]);
    }
    if (!can[0][t]) return 0;
    int k = 0, left = t;
    for (int i = 0; i < n; i++) {
        if (v[i] <= left && can[i + 1][left - v[i]]) {
            chosen[k++] = i + 1;
            left -= v[i];
        }
    }
    return k;
}

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    int v[200], chosen[200];
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    int k = pick_cans(n, t, v, chosen);
    if (k == 0) {
        printf("-1\n");
    } else {
        printf("%d\n", k);
        for (int i = 0; i < k; i++) printf("%s%d", i ? " " : "", chosen[i]);
        printf("\n");
    }
    return 0;
}
