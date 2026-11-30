#include <stdio.h>

int main(void) {
    int runs, balls;
    if (scanf("%d %d", &runs, &balls) != 2) return 0;   // the runs and the balls are already read

    // this runs, but gives a Wrong Answer: find and fix the bug
    printf("Runs: %d", runs);
    printf("Balls: %d\n", balls);

    return 0;
}
