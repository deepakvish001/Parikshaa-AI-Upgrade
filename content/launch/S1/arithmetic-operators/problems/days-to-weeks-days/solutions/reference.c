#include <stdio.h>

int main(void) {
    int d;
    if (scanf("%d", &d) != 1) return 0;
    int w = d / 7;
    int left = d % 7;
    printf("%d %d\n", w, left);
    return 0;
}
