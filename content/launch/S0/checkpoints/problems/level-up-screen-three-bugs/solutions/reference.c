#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char name[64];    // the player's name is already read
    int level;    // the finished level is already read
    if (scanf("%63s %d", name, &level) != 2) return 0;

    int after = level + 1;
    printf("Player: %s\n", name);
    printf("Level: %d\n", level);
    printf("Next level: %d\n", after);
    return 0;
}
