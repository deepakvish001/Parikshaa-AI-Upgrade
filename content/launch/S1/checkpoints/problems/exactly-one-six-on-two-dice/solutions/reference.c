#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    if ((a == 6) != (b == 6) || a + b == 7) printf("STAR\n");
    else printf("NO\n");
    return 0;
}
