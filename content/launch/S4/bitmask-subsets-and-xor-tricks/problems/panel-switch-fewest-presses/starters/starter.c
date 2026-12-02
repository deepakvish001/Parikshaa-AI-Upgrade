#include <stdio.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int s[20];
    for (int j = 0; j < n; j++) scanf("%d", &s[j]);
    /* TODO: prepare what you need from the switches here */
    while (q--) {
        int t;
        scanf("%d", &t);
        int ans = 0; /* TODO: the fewest switches that give pattern t, or -1 */
        printf("%d\n", ans);
    }
    return 0;
}
