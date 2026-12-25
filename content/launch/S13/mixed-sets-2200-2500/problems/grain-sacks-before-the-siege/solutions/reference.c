#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define WALL 1000000000000000LL

typedef struct {
    long long key, weight;
} Bend;

/* bends with key = place - shift, the largest place on top */
typedef struct {
    Bend* a;
    int n, room;
    long long shift;
} Side;

static void push(Side* s, long long key, long long weight) {
    if (s->n + 1 >= s->room) {
        s->room = s->room * 2 + 16;
        s->a = (Bend*)realloc(s->a, s->room * sizeof(Bend));
    }
    int i = ++s->n;
    while (i > 1 && s->a[i / 2].key < key) {
        s->a[i] = s->a[i / 2];
        i /= 2;
    }
    s->a[i].key = key;
    s->a[i].weight = weight;
}

static Bend pop(Side* s) {
    Bend top = s->a[1], last = s->a[s->n--];
    int i = 1;
    while (2 * i <= s->n) {
        int c = 2 * i;
        if (c < s->n && s->a[c + 1].key > s->a[c].key) c++;
        if (s->a[c].key <= last.key) break;
        s->a[i] = s->a[c];
        i = c;
    }
    s->a[i] = last;
    return top;
}

/* adds a bend of this weight at 0 and moves the same weight from the top of one side to the other */
static long long pass_over(Side* source, Side* target, long long weight) {
    long long extra = 0;
    push(source, -source->shift, weight);
    while (weight > 0) {
        Bend top = pop(source);
        long long use = top.weight < weight ? top.weight : weight, place = top.key + source->shift;
        extra += use * place;
        if (target->a[1].key == -place - target->shift) target->a[1].weight += use; /* the same bend, cut before */
        else push(target, -place - target->shift, use);
        if (top.weight > use) push(source, top.key, top.weight - use);
        weight -= use;
    }
    return extra;
}

/* Fort i has have[i] and needs low[i]..high[i]; toll[i] is for the road between forts i and i + 1. */
long long cheapest_supply(int n, const int* have, const int* low, const int* high, const int* toll) {
    long long sum = 0, least = 0, most = 0, lowest = 0;
    for (int i = 0; i < n; i++) {
        sum += have[i];
        least += low[i];
        most += high[i];
    }
    if (sum < least || sum > most) return -1;
    Side side[2] = {{NULL, 0, 0, 0}, {NULL, 0, 0, 0}}; /* falling, and rising with the opposite sign */
    push(&side[0], 0, WALL);
    push(&side[1], 0, WALL);
    for (int i = 0; i < n; i++) {
        side[0].shift += have[i] - high[i];
        side[1].shift += low[i] - have[i];
        if (i == n - 1) break;
        lowest += pass_over(&side[0], &side[1], toll[i]);
        lowest += pass_over(&side[1], &side[0], toll[i]);
    }
    for (int s = 0; s < 2; s++) {
        for (int i = 1; i <= side[s].n; i++) {
            long long place = side[s].a[i].key + side[s].shift;
            if (place > 0) lowest += place * side[s].a[i].weight;
        }
        free(side[s].a);
    }
    return lowest;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static int have[40001], low[40001], high[40001], toll[40001];
    for (int i = 0; i < n; i++) scanf("%d %d %d", &have[i], &low[i], &high[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d", &toll[i]);
    printf("%lld\n", cheapest_supply(n, have, low, high, toll));
    return 0;
}
