#include <stdio.h>

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int fee;
    if (m <= 60) {
        fee = 20;
    } else {
        int extra = m - 60;
        int hours = (extra + 59) / 60;   /* started hours: ceil(extra / 60) with whole numbers */
        fee = 20 + hours * 10;
    }
    printf("%d\n", fee);
    return 0;
}
