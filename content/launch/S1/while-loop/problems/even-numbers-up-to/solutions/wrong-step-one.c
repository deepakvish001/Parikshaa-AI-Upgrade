#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* starts at 1 and steps by 1: every house number is printed, the odd ones too */
    int i = 1;
    while (i <= n) {
        if (i > 1) printf(" ");
        printf("%d", i);
        i += 1;
    }
    printf("\n");
    return 0;
}
