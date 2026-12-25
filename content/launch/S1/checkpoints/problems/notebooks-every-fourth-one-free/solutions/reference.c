#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n, p;
    if (scanf("%d %d", &n, &p) != 2) return 0;
    printf("%d\n", (n - n / 4) * p);
    return 0;
}
