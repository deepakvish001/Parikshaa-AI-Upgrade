#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int value[805], number_of[805], low_of[805], group_of[805], stk[805];
static int head[805], nxt[2500], to[2500];
static int ticks, groups, top, size;

static int allowed(int v, int low, int high) {
    return value[v] >= low && value[v] <= high;
}

static void visit(int v, int low, int high);

static void step_to(int v, int u, int low, int high) {
    if (!number_of[u]) {
        visit(u, low, high);
        if (low_of[u] < low_of[v]) low_of[v] = low_of[u];
    } else if (!group_of[u]) {
        if (number_of[u] < low_of[v]) low_of[v] = number_of[u];
    }
}

static void visit(int v, int low, int high) {
    number_of[v] = low_of[v] = ++ticks;
    stk[top++] = v;
    for (int e = head[v]; e >= 0; e = nxt[e]) step_to(v, to[e], low, high);
    if (!allowed(v, low, high)) step_to(v, v ^ 1, low, high);
    if (low_of[v] == number_of[v]) {
        groups++;
        int u;
        do {
            u = stk[--top];
            group_of[u] = groups;
        } while (u != v);
    }
}

static int works(int low, int high) {
    for (int v = 0; v < size; v += 2)
        if (!allowed(v, low, high) && !allowed(v + 1, low, high)) return 0;
    memset(number_of, 0, sizeof number_of);
    memset(group_of, 0, sizeof group_of);
    ticks = groups = top = 0;
    for (int v = 0; v < size; v++)
        if (!number_of[v]) visit(v, low, high);
    for (int v = 0; v < size; v += 2)
        if (group_of[v] == group_of[v + 1]) return 0;
    return 1;
}

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* Rule r is four numbers rules[4r..4r+3] = i, s, j, t. Returns the smallest spread or -1. */
int narrowest_set(int n, const int* x, const int* y, int m, const int* rules) {
    size = 2 * n;
    for (int i = 0; i < n; i++) {
        value[2 * i] = x[i];
        value[2 * i + 1] = y[i];
    }
    for (int v = 0; v < size; v++) head[v] = -1;
    int edges = 0;
    for (int r = 0; r < m; r++) {
        int a = 2 * (rules[4 * r] - 1) + rules[4 * r + 1] - 1;
        int b = 2 * (rules[4 * r + 2] - 1) + rules[4 * r + 3] - 1;
        to[edges] = b ^ 1, nxt[edges] = head[a], head[a] = edges++;
        to[edges] = a ^ 1, nxt[edges] = head[b], head[b] = edges++;
    }
    int pitches[805];
    memcpy(pitches, value, sizeof(int) * size);
    qsort(pitches, size, sizeof(int), by_value);
    int total = 1;
    for (int i = 1; i < size; i++)
        if (pitches[i] != pitches[total - 1]) pitches[total++] = pitches[i];
    int best = -1, high = 0;
    for (int low = 0; low < total; low++) {
        if (high < low) high = low;
        while (high < total && !works(pitches[low], pitches[high])) high++;
        if (high == total) break;
        int spread = pitches[high] - pitches[low];
        if (best < 0 || spread < best) best = spread;
    }
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int x[405], y[405], rules[4805];
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    for (int r = 0; r < 4 * m; r++) scanf("%d", &rules[r]);
    printf("%d\n", narrowest_set(n, x, y, m, rules));
    return 0;
}
