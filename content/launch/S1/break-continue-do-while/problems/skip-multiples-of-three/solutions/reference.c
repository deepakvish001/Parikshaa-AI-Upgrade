#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int first = 1;
    for (int i = 1; i <= n; i++) {
        if (i % 3 == 0) {
            continue;
        }
        if (!first) printf(" ");
        printf("%d", i);
        first = 0;
    }
    printf("\n");
    return 0;
}
