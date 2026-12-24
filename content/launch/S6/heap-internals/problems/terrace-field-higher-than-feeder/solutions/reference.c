#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* height[0] is field 1. Returns the field number, or 0. */
int first_high_field(const int* height, int n) {
    for (int field = 2; field <= n; field++) {
        if (height[field - 1] > height[field / 2 - 1]) return field;
    }
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* height = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &height[i]);
    printf("%d\n", first_high_field(height, n));
    free(height);
    return 0;
}
