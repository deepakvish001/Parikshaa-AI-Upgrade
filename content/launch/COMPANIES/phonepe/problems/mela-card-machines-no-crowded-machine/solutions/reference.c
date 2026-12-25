#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long t, c; } Pr;
static int better(Pr a, Pr b) { return a.t > b.t || (a.t == b.t && a.c > b.c); }
/* parent[i] and value[i] for stall i (index 0 unused). Returns the total and writes the machine count. */
long long place_machines(int n, const int* parent, const int* value, int* machines) {
    Pr* off = (Pr*)calloc(n + 1, sizeof(Pr));
    Pr* alone = (Pr*)calloc(n + 1, sizeof(Pr));
    Pr* gain = (Pr*)calloc(n + 1, sizeof(Pr));
    char* has = (char*)calloc(n + 1, 1);
    for (int i = 1; i <= n; i++) {
        alone[i].t = value[i];
        alone[i].c = -1;
    }
    for (int v = n; v >= 1; v--) {
        Pr best = off[v];
        if (better(alone[v], best)) best = alone[v];
        if (has[v]) {
            Pr two = {alone[v].t + gain[v].t, alone[v].c + gain[v].c};
            if (better(two, best)) best = two;
        }
        if (v == 1) {
            *machines = (int)(-best.c);
            return best.t;
        }
        int p = parent[v];
        Pr step = {alone[v].t - off[v].t, alone[v].c - off[v].c};
        alone[p].t += off[v].t;
        alone[p].c += off[v].c;
        off[p].t += best.t;
        off[p].c += best.c;
        if (!has[p] || better(step, gain[p])) {
            gain[p] = step;
            has[p] = 1;
        }
    }
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* value = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &value[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int machines;
    long long total = place_machines(n, parent, value, &machines);
    printf("%lld %d\n", total, machines);
    return 0;
}
