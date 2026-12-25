#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 18)
/* A small hash table. A slot is in use only when its round matches the current round. */
typedef struct {
    int n, left, round;
    long long state;
    int key[SLOTS], val[SLOTS], used[SLOTS];
} Cards;

static int slot_of(Cards* a, int p) {
    unsigned h = ((unsigned)p * 2654435761u) >> 14;
    while (a->used[h] == a->round && a->key[h] != p) h = (h + 1) & (SLOTS - 1);
    return (int)h;
}

static int card_at(Cards* a, int p) {
    int h = slot_of(a, p);
    return a->used[h] == a->round ? a->val[h] : p + 1;
}

Cards* cards_new(int n, int seed) {
    Cards* a = (Cards*)calloc(1, sizeof(Cards));
    a->n = a->left = n;
    a->state = seed;
    a->round = 1;
    return a;
}

void cards_restart(Cards* a) {
    a->left = a->n;
    a->round++;
}

int cards_draw(Cards* a) {
    a->state = a->state * 48271 % 2147483647;
    int p = (int)(a->state % a->left);
    int card = card_at(a, p);
    int moving = card_at(a, a->left - 1);
    int h = slot_of(a, p);
    a->used[h] = a->round;
    a->key[h] = p;
    a->val[h] = moving;
    if (--a->left == 0) cards_restart(a);
    return card;
}

int main(void) {
    int n, seed, q;
    if (scanf("%d %d %d", &n, &seed, &q) != 3) return 0;
    Cards* cards = cards_new(n, seed);
    while (q--) {
        char op;
        if (scanf(" %c", &op) != 1) break;
        if (op == 'D') printf("%d\n", cards_draw(cards));
        else cards_restart(cards);
    }
    free(cards);
    return 0;
}
