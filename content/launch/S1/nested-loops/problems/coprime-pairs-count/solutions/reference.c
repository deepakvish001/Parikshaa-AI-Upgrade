#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int count = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i + 1; j <= n; j++) {
            int a = i, b = j;
            while (b != 0) {
                int r = a % b;
                a = b;
                b = r;
            }
            if (a == 1) {
                count++;
            }
        }
    }
    printf("%d\n", count);
    return 0;
}
