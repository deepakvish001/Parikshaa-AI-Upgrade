#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int small;
    if (scanf("%d", &small) != 1) return 0;
    int big = small;
    for (int i = 2; i <= n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        if (x < small) small = x;
        if (x > big) big = x;
    }
    printf("%d %d\n", small, big);
    return 0;
}
