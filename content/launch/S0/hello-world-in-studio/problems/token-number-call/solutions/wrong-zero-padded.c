#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    printf("Token %03d, please come to counter 1.\n", t);   // %03d adds zeros in front: 7 becomes 007
    return 0;
}
