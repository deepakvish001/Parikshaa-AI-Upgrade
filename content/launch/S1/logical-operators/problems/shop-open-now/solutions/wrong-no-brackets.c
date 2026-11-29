#include <stdio.h>

int main(void) {
    int o, c, t;
    if (scanf("%d %d %d", &o, &c, &t) != 3) return 0;
    /* the brackets around (t >= o || t < c) are missing: && is done first, so "|| t < c" stands alone
       and every daytime shop is OPEN before it opens */
    if ((o < c && o <= t && t < c) || o > c && t >= o || t < c) {
        printf("OPEN\n");
    } else {
        printf("CLOSED\n");
    }
    return 0;
}
