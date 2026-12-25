#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int target;    // the target is already read
    int scored;    // the runs scored are already read
    int overs;    // the overs in the match are already read
    int bowled;    // the balls bowled are already read
    if (scanf("%d %d %d %d", &target, &scored, &overs, &bowled) != 4) return 0;

    int runs = target - scored;
    int balls = overs * 6 - bowled;
    printf("Runs needed: %d\n", runs);
    printf("Balls left: %d\n", balls);
    return 0;
}
