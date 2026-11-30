#include <stdio.h>

int main(void) {
    int h, m;
    if (scanf("%d %d", &h, &m) != 2) return 0;
    int h12 = h % 12;
    if (h12 == 0) {              /* midnight hour and noon hour show 12 */
        h12 = 12;
    }
    if (h12 < 10) {
        printf("0");
    }
    printf("%d:", h12);
    if (m < 10) {
        printf("0");
    }
    printf("%d", m);
    if (h < 12) {
        printf(" AM\n");
    } else {
        printf(" PM\n");
    }
    return 0;
}
