#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Each player has a chain of given hints: head is the oldest, tail the newest. */
typedef struct {
    int k, window, used;
    int head[100001], tail[100001], held[100001];
    int when[50005], after[50005];
} Limit;

Limit* limit_new(int k, int window) {
    Limit* a = (Limit*)calloc(1, sizeof(Limit));
    a->k = k;
    a->window = window;
    return a;
}

int limit_tap(Limit* a, int player, int t) {
    while (a->held[player] > 0 && a->when[a->head[player]] <= t - a->window) {
        a->head[player] = a->after[a->head[player]];
        a->held[player]--;
    }
    if (a->held[player] >= a->k) return 0;
    int node = ++a->used;
    a->when[node] = t;
    if (a->held[player] == 0) a->head[player] = node;
    else a->after[a->tail[player]] = node;
    a->tail[player] = node;
    a->held[player]++;
    return 1;
}

int main(void) {
    int k, window, q;
    if (scanf("%d %d %d", &k, &window, &q) != 3) return 0;
    Limit* limit = limit_new(k, window);
    while (q--) {
        int player, t;
        if (scanf("%d %d", &player, &t) != 2) break;
        printf("%d\n", limit_tap(limit, player, t));
    }
    free(limit);
    return 0;
}
