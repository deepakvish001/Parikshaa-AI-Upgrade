#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int tc = 1; tc <= t; tc++) {
        int n;
        scanf("%d", &n);
        int pos = 0;
        for (int i = 1; i <= n; i++) {
            int x;
            scanf("%d", &x);
            if (pos == 0 && x > 1000) {
                pos = i;
            }
        }
        printf("%d\n", pos);
    }
    return 0;
}
