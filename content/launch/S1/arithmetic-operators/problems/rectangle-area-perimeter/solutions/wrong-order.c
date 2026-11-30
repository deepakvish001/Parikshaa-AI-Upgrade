#include <stdio.h>

int main(void) {
    int l, w;
    if (scanf("%d %d", &l, &w) != 2) return 0;
    int area = l * w;
    int perimeter = 2 * (l + w);
    printf("%d %d\n", perimeter, area);   /* the 2 answers are in the wrong order */
    return 0;
}
