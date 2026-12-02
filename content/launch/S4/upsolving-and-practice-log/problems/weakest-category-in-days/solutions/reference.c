#include <stdio.h>
#include <stdlib.h>

int main(void) {
    const char *names[6] = {"misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"};
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* pre[6 * i + k] = how many of the entries 1..i have category k + 1 */
    int *pre = calloc((size_t)(n + 1) * 6, sizeof(int));
    for (int i = 1; i <= n; i++) {
        int c;
        scanf("%d", &c);
        for (int k = 0; k < 6; k++) pre[6 * i + k] = pre[6 * (i - 1) + k];
        pre[6 * i + c - 1]++;
    }
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        int best = 0, bestCnt = -1;
        for (int k = 0; k < 6; k++) {
            int cnt = pre[6 * r + k] - pre[6 * (l - 1) + k];
            if (cnt > bestCnt) { bestCnt = cnt; best = k; }   /* strict: ties keep the smaller */
        }
        printf("%s %d\n", names[best], bestCnt);
    }
    free(pre);
    return 0;
}
