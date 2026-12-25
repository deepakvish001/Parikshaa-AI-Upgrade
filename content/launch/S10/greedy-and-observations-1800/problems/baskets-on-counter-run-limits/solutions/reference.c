#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes one valid row into row and returns its length, or returns 0 when none exists. */
int build_row(int m, const int* c, const int* lim, int* row) {
    long long left[8], total = 0;
    for (int i = 0; i < m; i++) {
        left[i] = c[i];
        total += c[i];
    }
    for (int i = 0; i < m; i++)
        if (left[i] > (long long)lim[i] * (total - left[i] + 1)) return 0;
    int at = 0, last = -1, run = 0;
    while (total > 0) {
        for (int x = 0; x < m; x++) {
            if (!left[x] || (x == last && run == lim[x])) continue;
            int now = x == last ? run + 1 : 1;
            left[x]--;
            total--;
            int safe = 1;
            for (int i = 0; i < m; i++) {
                long long room = (long long)lim[i] * (total - left[i] + 1) - (i == x ? now : 0);
                if (left[i] > room) safe = 0;
            }
            if (safe) {
                row[at++] = x + 1;
                last = x;
                run = now;
                break;
            }
            left[x]++;
            total++;
        }
    }
    return at;
}

int main(void) {
    int m, c[8], lim[8];
    static int row[100005];
    if (scanf("%d", &m) != 1) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &c[i]);
    for (int i = 0; i < m; i++) scanf("%d", &lim[i]);
    int len = build_row(m, c, lim, row);
    if (len == 0) printf("-1");
    for (int i = 0; i < len; i++) printf(i ? " %d" : "%d", row[i]);
    printf("\n");
    return 0;
}
