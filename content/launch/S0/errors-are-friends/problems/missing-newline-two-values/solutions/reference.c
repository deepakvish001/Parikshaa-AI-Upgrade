#include <stdio.h>

int main(void) {
    int runs, balls;
    if (scanf("%d %d", &runs, &balls) != 2) return 0;
    printf("Runs: %d\n", runs);
    printf("Balls: %d\n", balls);
    return 0;
}
