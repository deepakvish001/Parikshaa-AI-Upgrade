#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_switches(const char* a, const char* b, const char* c) {
    int n = strlen(a), m = strlen(b);
    const int big = 1000000000;
    static int fa[1300], fb[1300];
    for (int j = 0; j <= m; j++) fa[j] = fb[j] = big;
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            if (i == 0 && j == 0) continue;
            char z = c[i + j - 1];
            int na = big, nb = big;
            if (i && a[i - 1] == z) na = (i == 1 && j == 0) ? 0 : (fa[j] < fb[j] + 1 ? fa[j] : fb[j] + 1);
            if (j && b[j - 1] == z) nb = (i == 0 && j == 1) ? 0 : (fb[j - 1] < fa[j - 1] + 1 ? fb[j - 1] : fa[j - 1] + 1);
            fa[j] = na;
            fb[j] = nb;
        }
    }
    int best = fa[m] < fb[m] ? fa[m] : fb[m];
    return best < big ? best : -1;
}

int main(void) {
    static char a[1300], b[1300], c[2500];
    if (scanf("%1299s %1299s %2499s", a, b, c) != 3) return 0;
    printf("%d\n", fewest_switches(a, b, c));
    return 0;
}
