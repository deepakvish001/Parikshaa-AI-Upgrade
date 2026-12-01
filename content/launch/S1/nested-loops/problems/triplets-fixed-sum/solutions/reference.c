#include <stdio.h>

int main(void) {
    int n, s;
    if (scanf("%d %d", &n, &s) != 2) return 0;
    int count = 0;
    for (int a = 1; a <= n; a++) {
        for (int b = a + 1; b <= n; b++) {
            int c = s - a - b;
            if (c > b && c <= n) {
                count++;
            }
        }
    }
    printf("%d\n", count);
    return 0;
}
