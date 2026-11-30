#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int tc = 1; tc <= t; tc++) {
        int n, p;
        scanf("%d %d", &n, &p);
        int passed = 0;
        for (int i = 0; i < n; i++) {
            int x;
            scanf("%d", &x);
            if (x >= p) {
                passed++;
            }
        }
        printf("%d\n", passed);
    }
    return 0;
}
