#include <stdio.h>

int main(void) {
    int d1, d2;
    if (scanf("%d %d", &d1, &d2) != 2) return 0;
    int count = 0;
    if (d2 >= d1) {
        for (int d = d1; d <= d2; d++) {        /* both ends included */
            count++;
        }
    } else {
        for (int d = d1; d <= 365; d++) {       /* d1 up to the last day of the year */
            count++;
        }
        for (int d = 1; d <= d2; d++) {         /* then day 1 up to d2 */
            count++;
        }
    }
    printf("%d\n", count);
    return 0;
}
