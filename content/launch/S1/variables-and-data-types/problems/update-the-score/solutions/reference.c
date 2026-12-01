#include <stdio.h>

int main(void) {
    int oldScore, newScore;
    if (scanf("%d %d", &oldScore, &newScore) != 2) return 0;
    int score = oldScore;
    printf("Before: %d\n", score);
    score = newScore;
    printf("After: %d\n", score);
    return 0;
}
