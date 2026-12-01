#include <stdio.h>

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    if (m >= 33) {               /* "33 or more" means >= */
        printf("PASS\n");
    } else {
        printf("FAIL\n");
    }
    return 0;
}
