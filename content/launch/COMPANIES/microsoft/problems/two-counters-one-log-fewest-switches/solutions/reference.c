#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_switches(const char* a, const char* b, const char* c) {
    int n = strlen(a), m = strlen(b);
    int far = n + m + 1;
    int fa[1001], fb[1001];
    for (int j = 0; j <= m; j++) fa[j] = fb[j] = far;
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            if (i == 0 && j == 0) {
                fa[0] = fb[0] = 0;
                continue;
            }
            int x = far, y = far;
            if (i > 0 && a[i - 1] == c[i + j - 1]) x = fa[j] < fb[j] + 1 ? fa[j] : fb[j] + 1;
            if (j > 0 && b[j - 1] == c[i + j - 1]) y = fb[j - 1] < fa[j - 1] + 1 ? fb[j - 1] : fa[j - 1] + 1;
            fa[j] = x;
            fb[j] = y;
        }
    }
    int best = fa[m] < fb[m] ? fa[m] : fb[m];
    return best < far ? best : -1;
}

int main(void) {
    static char a[1005], b[1005], c[2005];
    if (scanf("%1000s %1000s %2000s", a, b, c) != 3) return 0;
    printf("%d\n", fewest_switches(a, b, c));
    return 0;
}
