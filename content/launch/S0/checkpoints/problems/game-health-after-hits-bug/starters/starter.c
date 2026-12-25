#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int health;    // the starting health is already read
    int hits;    // the number of hits is already read
    int damage;    // the damage of one hit is already read
    if (scanf("%d %d %d", &health, &hits, &damage) != 3) return 0;

    // this runs, but gives a Wrong Answer: find and fix the bug
    int rest = (health - hits) * damage;
    printf("Health left: %d\n", rest);
    return 0;
}
