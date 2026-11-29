#include <stdio.h>

int main(void) {
    int h1, m1, h2, m2;
    if (scanf("%d %d %d %d", &h1, &m1, &h2, &m2) != 4) return 0;
    int start = h1 * 60 + m1;   /* minutes after midnight */
    int end = h2 * 60 + m2;
    if (end <= start) {         /* earlier or equal: the shift ends on the next day */
        end = end + 1440;
    }
    printf("%d\n", end - start);
    return 0;
}
