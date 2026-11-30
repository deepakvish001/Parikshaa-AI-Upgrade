#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int prev;
    if (scanf("%d", &prev) != 1) return 0;
    int ans = -1;
    for (int i = 2; i <= n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        if (x == prev) {
            ans = i;
            break;
        }
        prev = x;
    }
    if (ans == -1) printf("NONE\n"); else printf("%d\n", ans);
    return 0;
}
