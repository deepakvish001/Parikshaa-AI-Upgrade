#include <stdio.h>

int main(void) {
    int p;
    if (scanf("%d", &p) != 1) return 0;
    int tries = 0;
    int a;
    do {
        tries++;
        scanf("%d", &a);
    } while (a != p && tries < 3);
    if (a == p) {
        printf("OPEN %d\n", tries);
    } else {
        printf("BLOCKED\n");
    }
    return 0;
}
