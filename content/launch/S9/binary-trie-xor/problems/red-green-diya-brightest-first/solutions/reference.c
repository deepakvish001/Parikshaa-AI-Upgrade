#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int child[2400100][2], cnt[2400100];
static int used = 3; /* node 1 is the red root, node 2 is the green root */
static long long total = 0;

static void add(int node, int value) {
    cnt[node]++;
    for (int b = 29; b >= 0; b--) {
        int bit = (value >> b) & 1;
        if (!child[node][bit]) child[node][bit] = used++;
        node = child[node][bit];
        cnt[node]++;
    }
}

static int match(int u, int v, int b, int glow) {
    if (!cnt[u] || !cnt[v]) return 0;
    int made = 0;
    if (b < 0) {
        made = cnt[u] < cnt[v] ? cnt[u] : cnt[v];
        total += (long long)made * glow;
    } else {
        int high = glow | (1 << b);
        made += match(child[u][0], child[v][1], b - 1, high);
        made += match(child[u][1], child[v][0], b - 1, high);
        made += match(child[u][0], child[v][0], b - 1, glow);
        made += match(child[u][1], child[v][1], b - 1, glow);
    }
    cnt[u] -= made;
    cnt[v] -= made;
    return made;
}

long long pair_total(int n, const int* red, const int* green) {
    for (int i = 0; i < n; i++) add(1, red[i]);
    for (int i = 0; i < n; i++) add(2, green[i]);
    match(1, 2, 29, 0);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* red = (int*)malloc(n * sizeof(int));
    int* green = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &red[i]);
    for (int i = 0; i < n; i++) scanf("%d", &green[i]);
    printf("%lld\n", pair_total(n, red, green));
    free(red);
    free(green);
    return 0;
}
