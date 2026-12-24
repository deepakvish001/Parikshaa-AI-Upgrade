#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define IDS 100001
typedef struct {
    int *since[IDS], *levels[IDS];
    int len[IDS], cap[IDS];
    int saved;
} Equalizer;

Equalizer* equalizer_new(int n) {
    (void)n;
    return (Equalizer*)calloc(1, sizeof(Equalizer));
}

int move_slider(Equalizer* e, int s, int level) {
    int n = e->len[s];
    int old = n ? e->levels[s][n - 1] : 0;
    if (n && e->since[s][n - 1] == e->saved) {
        e->levels[s][n - 1] = level;
        return old;
    }
    if (n == e->cap[s]) {
        e->cap[s] = n ? 2 * n : 2;
        e->since[s] = (int*)realloc(e->since[s], e->cap[s] * sizeof(int));
        e->levels[s] = (int*)realloc(e->levels[s], e->cap[s] * sizeof(int));
    }
    e->since[s][n] = e->saved;
    e->levels[s][n] = level;
    e->len[s] = n + 1;
    return old;
}

int save_preset(Equalizer* e) {
    return e->saved++;
}

int level_in(Equalizer* e, int preset, int s) {
    int lo = 0, hi = e->len[s];
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (e->since[s][mid] <= preset) lo = mid + 1;
        else hi = mid;
    }
    return lo ? e->levels[s][lo - 1] : 0;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    Equalizer* eq = equalizer_new(n);
    while (q--) {
        char op;
        int a, b;
        if (scanf(" %c", &op) != 1) break;
        if (op == 'S') printf("%d\n", save_preset(eq));
        else if (scanf("%d %d", &a, &b) == 2) printf("%d\n", op == 'M' ? move_slider(eq, a, b) : level_in(eq, a, b));
    }
    return 0;
}
