#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int* weights; int n; int at; } Belt;
int belt_more(Belt* b) { return b->at < b->n; }
int belt_take(Belt* b) { return b->weights[b->at++]; }

typedef struct { Belt* belt; int held; } Scanner;

Scanner* belt_new(Belt* b) {
    Scanner* s = (Scanner*)malloc(sizeof(Scanner));
    s->belt = b;
    s->held = -1;
    return s;
}

int belt_peek(Scanner* s) {
    if (s->held == -1 && belt_more(s->belt)) s->held = belt_take(s->belt);
    return s->held;
}

int belt_next(Scanner* s) {
    int weight = belt_peek(s);
    s->held = -1;
    return weight;
}

int belt_has_next(Scanner* s) { return s->held != -1 || belt_more(s->belt); }

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    Belt belt = {(int*)malloc((n + 1) * sizeof(int)), n, 0};
    for (int i = 0; i < n; i++) scanf("%d", &belt.weights[i]);
    Scanner* s = belt_new(&belt);
    while (q--) {
        char op[16];
        scanf("%15s", op);
        if (op[0] == 'p') printf("%d\n", belt_peek(s));
        else if (op[0] == 'n') printf("%d\n", belt_next(s));
        else printf("%d\n", belt_has_next(s));
    }
    return 0;
}
