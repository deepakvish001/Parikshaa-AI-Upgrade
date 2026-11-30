#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    /* C has no min or max for int, so "x < y ? x : y" picks the smaller one (it is a short if) */
    int low = a < b ? a : b;
    int high = a < b ? b : a;
    printf("%d %d\n", low, high);
    return 0;
}
