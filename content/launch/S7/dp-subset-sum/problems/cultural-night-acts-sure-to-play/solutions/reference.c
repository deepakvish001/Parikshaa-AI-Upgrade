#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns -1 if no pick lasts t, else the number of sure acts, written to out in increasing order. */
int sure_acts(int n, int t, const int* d, int* out) {
    static char before[201][10001];
    static char after[10001];
    static char sure[200];
    before[0][0] = 1;
    for (int i = 0; i < n; i++) {
        for (int s = 0; s <= t; s++) before[i + 1][s] = before[i][s] || (s >= d[i] && before[i][s - d[i]]);
    }
    if (!before[n][t]) return -1;
    after[0] = 1;
    for (int i = n - 1; i >= 0; i--) {
        int without = 0;
        for (int a = 0; a <= t && !without; a++) without = before[i][a] && after[t - a];
        sure[i] = !without;
        for (int s = t; s >= d[i]; s--) after[s] |= after[s - d[i]];
    }
    int m = 0;
    for (int i = 0; i < n; i++) {
        if (sure[i]) out[m++] = i + 1;
    }
    return m;
}

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    int d[200], out[200];
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    int m = sure_acts(n, t, d, out);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) printf("%d%c", out[i], i + 1 < m ? ' ' : '\n');
    return 0;
}
