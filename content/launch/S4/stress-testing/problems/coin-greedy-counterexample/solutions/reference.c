#include <stdio.h>

int best[2000], greedy[2000];

int main(void) {
    int m, c[10];
    if (scanf("%d", &m) != 1) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &c[i]);
    /* If "largest token first" ever fails, it already fails below c[m-2] + c[m-1]. */
    int limit = (m >= 2) ? c[m - 2] + c[m - 1] : 1;
    int top = 0;
    for (int x = 1; x < limit; x++) {
        while (top + 1 < m && c[top + 1] <= x) top++;
        greedy[x] = 1 + greedy[x - c[top]];
        int fewest = best[x - c[0]];
        for (int i = 1; i <= top; i++)
            if (best[x - c[i]] < fewest) fewest = best[x - c[i]];
        best[x] = 1 + fewest;
        if (greedy[x] > best[x]) {
            printf("%d\n", x);
            return 0;
        }
    }
    printf("-1\n");
    return 0;
}
