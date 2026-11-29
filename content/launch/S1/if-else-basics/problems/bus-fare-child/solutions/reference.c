#include <stdio.h>

int main(void) {
    int age, f;
    if (scanf("%d %d", &age, &f) != 2) return 0;
    int fare = f;                /* full fare by default */
    if (age < 12) {
        fare = (f + 1) / 2;      /* half, rounded up */
    }
    printf("%d\n", fare);
    return 0;
}
