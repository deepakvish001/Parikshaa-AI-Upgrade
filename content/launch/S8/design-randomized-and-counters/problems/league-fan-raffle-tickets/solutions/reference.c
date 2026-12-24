#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Each ticket has a number. A fan's tickets form a stack through `below`. */
typedef struct {
    int size, made;
    int row[80005];
    int owner[80005], place[80005], below[80005];
    int top[100001], held[100001];
} Raffle;

Raffle* raffle_new(void) {
    return (Raffle*)calloc(1, sizeof(Raffle));
}

int raffle_buy(Raffle* a, int fan) {
    int ticket = ++a->made;
    a->owner[ticket] = fan;
    a->place[ticket] = a->size;
    a->row[a->size++] = ticket;
    a->below[ticket] = a->top[fan];
    a->top[fan] = ticket;
    return ++a->held[fan];
}

int raffle_refund(Raffle* a, int fan) {
    int ticket = a->top[fan];
    if (!ticket) return 0;
    a->top[fan] = a->below[ticket];
    a->held[fan]--;
    int p = a->place[ticket];
    int end = a->row[--a->size];
    if (p < a->size) {
        a->row[p] = end;
        a->place[end] = p;
    }
    return 1;
}

int raffle_draw(Raffle* a, int r) {
    return a->size ? a->owner[a->row[r % a->size]] : -1;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    Raffle* raffle = raffle_new();
    while (q--) {
        char kind;
        int x;
        if (scanf(" %c %d", &kind, &x) != 2) break;
        printf("%d\n", kind == 'B' ? raffle_buy(raffle, x) : kind == 'F' ? raffle_refund(raffle, x) : raffle_draw(raffle, x));
    }
    free(raffle);
    return 0;
}
