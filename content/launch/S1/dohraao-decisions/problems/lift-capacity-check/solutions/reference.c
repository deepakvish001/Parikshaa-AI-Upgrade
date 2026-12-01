#include <stdio.h>

int main(void) {
    int p, w;
    if (scanf("%d %d", &p, &w) != 2) return 0;
    /* both limits must hold: at most 8 people and at most 680 kg */
    if (p <= 8 && w <= 680) {
        printf("OK\n");
    } else {
        printf("OVERLOAD\n");
    }
    return 0;
}
