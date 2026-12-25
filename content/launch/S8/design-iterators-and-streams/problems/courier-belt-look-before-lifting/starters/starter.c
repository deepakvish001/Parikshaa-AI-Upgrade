#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int* weights; int n; int at; } Belt;
int belt_more(Belt* b) { return b->at < b->n; }
int belt_take(Belt* b) { return b->weights[b->at++]; }

typedef struct { int unused; } Scanner;
Scanner* belt_new(Belt* b) { return NULL; }
int belt_peek(Scanner* s) { return 0; }
int belt_next(Scanner* s) { return 0; }
int belt_has_next(Scanner* s) { return 0; }

int main(void) {
    /* read the input, solve, print */
    return 0;
}
