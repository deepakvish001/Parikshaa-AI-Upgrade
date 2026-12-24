#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int window, head, tail;
    long long total;
    int t[50005], people[50005];
} Gate;

Gate* gate_new(int window) {
    Gate* g = (Gate*)calloc(1, sizeof(Gate));
    g->window = window;
    return g;
}

void gate_enter(Gate* g, int t, int people) {
    g->t[g->tail] = t;
    g->people[g->tail] = people;
    g->tail++;
    g->total += people;
}

long long gate_recent(Gate* g, int t) {
    while (g->head < g->tail && g->t[g->head] <= t - g->window) g->total -= g->people[g->head++];
    return g->total;
}

int main(void) {
    int window, q;
    if (scanf("%d %d", &window, &q) != 2) return 0;
    Gate* gate = gate_new(window);
    while (q--) {
        char kind;
        int t, people;
        if (scanf(" %c %d", &kind, &t) != 2) break;
        if (kind == 'E') {
            if (scanf("%d", &people) == 1) gate_enter(gate, t, people);
        } else {
            printf("%lld\n", gate_recent(gate, t));
        }
    }
    free(gate);
    return 0;
}
