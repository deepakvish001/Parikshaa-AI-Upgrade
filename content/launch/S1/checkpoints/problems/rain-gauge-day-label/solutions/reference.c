#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    int total = a + b;
    if (total == 0) puts("DRY");
    else if (total <= 10) puts("LIGHT");
    else if (total <= 50) puts("GOOD");
    else puts("HEAVY");
    return 0;
}
