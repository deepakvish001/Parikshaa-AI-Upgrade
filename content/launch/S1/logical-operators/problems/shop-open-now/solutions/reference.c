#include <stdio.h>

int main(void) {
    int o, c, t;
    if (scanf("%d %d %d", &o, &c, &t) != 3) return 0;
    /* a daytime shop (o < c), or a night shop (o > c) that is open from o to midnight or from midnight to c */
    if ((o < c && o <= t && t < c) || (o > c && (t >= o || t < c))) {
        printf("OPEN\n");
    } else {
        printf("CLOSED\n");
    }
    return 0;
}
