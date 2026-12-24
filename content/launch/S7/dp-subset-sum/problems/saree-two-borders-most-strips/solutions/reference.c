#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the most strips used by two borders of equal length, 0 if none. */
int most_strips(int n, const int* s) {
    static int best[5001], nxt[5001];
    int total = 0;
    for (int i = 0; i < n; i++) total += s[i];
    for (int d = 0; d <= total; d++) best[d] = -1;
    best[0] = 0;
    for (int i = 0; i < n; i++) {
        int x = s[i];
        for (int d = 0; d <= total; d++) nxt[d] = best[d];
        for (int d = 0; d <= total; d++) {
            if (best[d] < 0) continue;
            if (d + x <= total && best[d] + 1 > nxt[d + x]) nxt[d + x] = best[d] + 1;
            int e = abs(d - x);
            if (e <= total && best[d] + 1 > nxt[e]) nxt[e] = best[d] + 1;
        }
        for (int d = 0; d <= total; d++) best[d] = nxt[d];
    }
    return best[0];
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int s[100];
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%d\n", most_strips(n, s));
    return 0;
}
