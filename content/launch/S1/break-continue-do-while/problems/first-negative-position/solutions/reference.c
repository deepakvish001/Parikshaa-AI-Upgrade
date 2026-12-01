#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int pos = -1;
    for (int day = 1; day <= n; day++) {
        int x;
        scanf("%d", &x);
        if (x < 0) {
            pos = day;
            break;
        }
    }
    printf("%d\n", pos);
    return 0;
}
