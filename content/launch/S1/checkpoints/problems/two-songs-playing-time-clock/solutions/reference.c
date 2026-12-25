#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    int total = a + b;
    printf("%d:%02d\n", total / 60, total % 60);
    return 0;
}
