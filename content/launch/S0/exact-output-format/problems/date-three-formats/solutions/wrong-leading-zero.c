#include <stdio.h>

int main(void) {
    int d, m, y;
    if (scanf("%d %d %d", &d, &m, &y) != 3) return 0;
    printf("%02d/%02d/%d\n", d, m, y);   // %02d adds a leading zero: 5 becomes 05
    printf("%02d-%02d-%d\n", d, m, y);
    printf("%02d.%02d.%d\n", d, m, y);
    return 0;
}
