#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char lights[1000000];
static int length, flipped, total;

/* A row of n lights, all off. */
void setup_row(int n) {
    length = n;
    flipped = total = 0;
    memset(lights, 0, sizeof lights);
}

/* Switch light i (from 1) on. */
void turn_on(int i) {
    if (lights[i - 1] == flipped) {
        lights[i - 1] = (char)(1 - flipped);
        total++;
    }
}

/* Switch light i (from 1) off. */
void turn_off(int i) {
    if (lights[i - 1] != flipped) {
        lights[i - 1] = (char)flipped;
        total--;
    }
}

/* Every light changes its state. */
void flip(void) {
    flipped = 1 - flipped;
    total = length - total;
}

/* 1 if every light is on, else 0. */
int all_on(void) {
    return total == length;
}

/* 1 if some light is on, else 0. */
int any_on(void) {
    return total > 0;
}

/* The number of lights that are on. */
int how_many(void) {
    return total;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    setup_row(n);
    while (q--) {
        char op[8];
        int i;
        if (scanf("%7s", op) != 1) break;
        if (strcmp(op, "on") == 0 || strcmp(op, "off") == 0) {
            if (scanf("%d", &i) != 1) break;
            if (op[1] == 'n') turn_on(i);
            else turn_off(i);
        } else if (strcmp(op, "flip") == 0) {
            flip();
        } else if (strcmp(op, "all") == 0) {
            printf("%d\n", all_on());
        } else if (strcmp(op, "any") == 0) {
            printf("%d\n", any_on());
        } else {
            printf("%d\n", how_many());
        }
    }
    return 0;
}
