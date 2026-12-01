#include <stdio.h>
#include <stdlib.h>

static char s[800005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int *pre = malloc(sizeof(int) * 800005);
    while (t--) {
        int n;
        scanf("%d %800000s", &n, s);
        /* pre[c] = how many '1' are among the first c lights */
        pre[0] = 0;
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + (s[i] == '1');
        int ones = pre[n];
        int best = n;
        /* cut c: lights 0..c-1 must be 0, lights c..n-1 must be 1; c = 0 and c = n are allowed */
        for (int c = 0; c <= n; c++) {
            int cost = pre[c] + (n - c) - (ones - pre[c]);
            if (cost < best) best = cost;
        }
        printf("%d\n", best);
    }
    free(pre);
    return 0;
}
