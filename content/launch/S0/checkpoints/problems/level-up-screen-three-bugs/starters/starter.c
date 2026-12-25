#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char name[64];    // the player's name is already read
    int level;    // the finished level is already read
    if (scanf("%63s %d", name, &level) != 2) return 0;

    // this runs, but gives a Wrong Answer: find and fix the 3 bugs
    int after = level;
    printf("DEBUG %s\n", name);
    printf("Player: %s\n", name);
    printf("Levl: %d\n", level);
    printf("Next level: %d\n", after);
    return 0;
}
