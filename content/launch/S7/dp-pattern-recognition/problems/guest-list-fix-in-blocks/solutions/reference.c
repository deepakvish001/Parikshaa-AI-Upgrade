#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int edit_cost(const char* s, const char* t, int r, int o, int e) {
    int n = (int)strlen(s), m = (int)strlen(t);
    const int INF = 1000000000;
    static int best[1002], cut[1002];
    best[0] = 0;
    for (int j = 1; j <= m; j++) {
        best[j] = o + e * j;
        cut[j] = INF;
    }
    for (int i = 1; i <= n; i++) {
        int diag = best[0], grow = INF;
        best[0] = o + e * i;
        for (int j = 1; j <= m; j++) {
            int up = best[j];
            int c = cut[j] + e < up + o + e ? cut[j] + e : up + o + e;
            grow = grow + e < best[j - 1] + o + e ? grow + e : best[j - 1] + o + e;
            int v = diag + (s[i - 1] == t[j - 1] ? 0 : r);
            if (c < v) v = c;
            if (grow < v) v = grow;
            cut[j] = c;
            best[j] = v;
            diag = up;
        }
    }
    return best[m];
}

int main(void) {
    static char s[1002], t[1002];
    int r, o, e;
    if (scanf("%1000s %1000s %d %d %d", s, t, &r, &o, &e) != 5) return 0;
    printf("%d\n", edit_cost(s, t, r, o, e));
    return 0;
}
