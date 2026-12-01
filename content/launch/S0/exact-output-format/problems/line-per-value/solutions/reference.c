#include <stdio.h>

int main(void) {
    char f1[16], f2[16], f3[16];
    if (scanf("%15s %15s %15s", f1, f2, f3) != 3) return 0;
    printf("%s\n%s\n%s\n", f1, f2, f3);
    printf("%s %s %s\n", f1, f2, f3);
    return 0;
}
