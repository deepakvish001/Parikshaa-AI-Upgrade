#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOST 40005
static int cave[2 * MOST], up[2 * MOST], order[2 * MOST], parts[MOST];  // the parts of the mine, one after another
static int old_cave[MOST], old_up[MOST], old_order[MOST];
static int size[MOST], side[MOST], dist[MOST], place[MOST];
static long long steep[2][MOST], low[2][MOST], best[2][MOST];
static const long long* loss;

int by_loss(const void* x, const void* y) {
    long long i = loss[*(const int*)x + 1], j = loss[*(const int*)y + 1];
    return (i > j) - (i < j);
}

// p[i] is the cave from which cave i was dug, a[i] the need of its drill, b[i] the loss for each tunnel.
// Write the answers for the caves 1..n into need[1..n].
void pressure_needed(int n, const int* p, const long long* a, const long long* b, long long* need) {
    // A part: its caves (a cave comes after the one above it), the index of the cave above each one, and the
    // indices in order of the loss.
    for (int i = 0; i < n; i++) {
        need[i + 1] = a[i + 1];
        cave[i] = i + 1;
        up[i] = i == 0 ? 0 : p[i + 1] - 1;
        order[i] = i;
    }
    loss = b;
    qsort(order, n, sizeof(int), by_loss);
    int used = n, waiting = 1;
    parts[0] = n;
    while (waiting > 0) {
        int m = parts[--waiting];
        used -= m;
        if (m == 2) {
            int u = cave[used], v = cave[used + 1];
            if (a[v] + b[v] > need[u]) need[u] = a[v] + b[v];
            if (a[u] + b[u] > need[v]) need[v] = a[u] + b[u];
            continue;
        }
        for (int i = 0; i < m; i++) {
            old_cave[i] = cave[used + i];
            old_up[i] = up[used + i];
            old_order[i] = order[used + i];
            size[i] = 1;
            side[i] = dist[i] = 0;
        }
        int c = m - 1, d = 0;
        while (size[c] * 2 < m) {
            size[old_up[c]] += size[c];
            c--;
        }
        // Two groups of branches around cave c: the branch above c is in group 0.
        for (int x = c; x != 0;) {
            x = old_up[x];
            dist[x] = ++d;
        }
        side[c] = 2;
        int load[2] = {m - size[c], 0}, deep[2] = {d, 0}, lines[2] = {0, 0};
        for (int i = 0; i < m; i++) {
            if (i == c || dist[i] > 0) continue;  // c and the caves above it are done
            int x = old_up[i];
            if (x == c) {
                side[i] = load[0] <= load[1] ? 0 : 1;
                load[side[i]] += size[i];
                dist[i] = 1;
            } else {
                side[i] = side[x];
                dist[i] = dist[x] + 1;
            }
            if (dist[i] > deep[side[i]]) deep[side[i]] = dist[i];
        }
        // The upper border of the lines need = steep * x + low, for x tunnels on the other side of c.
        for (int j = 0; j < m; j++) {
            int i = old_order[j];
            if (i == c) continue;
            long long *ks = steep[side[i]], *ms = low[side[i]];
            int s = lines[side[i]];
            long long k = b[old_cave[i]], y = a[old_cave[i]] + k * dist[i];
            if (s > 0 && ks[s - 1] == k && ms[s - 1] >= y) continue;
            while (s > 0 && ms[s - 1] <= y) s--;
            while (s > 1 && (ms[s - 2] - ms[s - 1]) * (k - ks[s - 1]) >= (ms[s - 1] - y) * (ks[s - 1] - ks[s - 2])) s--;
            ks[s] = k;
            ms[s] = y;
            lines[side[i]] = s + 1;
        }
        for (int g = 0; g < 2; g++) {
            const long long *ks = steep[g], *ms = low[g];
            int t = 0;
            for (int x = 1; x <= deep[1 - g]; x++) {
                while (t + 1 < lines[g] && ks[t + 1] * x + ms[t + 1] >= ks[t] * x + ms[t]) t++;
                best[1 - g][x] = ks[t] * x + ms[t];
            }
        }
        for (int i = 0; i < m; i++) {
            if (i != c && best[side[i]][dist[i]] > need[old_cave[i]]) need[old_cave[i]] = best[side[i]][dist[i]];
        }
        for (int g = 0; g < 2; g++) {
            int kept = 0, at = used;
            for (int i = 0; i < m; i++) {
                if (side[i] == 1 - g) continue;
                place[i] = kept;
                cave[used + kept] = old_cave[i];
                up[used + kept] = kept == 0 ? 0 : place[old_up[i]];
                kept++;
            }
            for (int j = 0; j < m; j++) {
                if (side[old_order[j]] != 1 - g) order[at++] = place[old_order[j]];
            }
            used += kept;
            parts[waiting++] = kept;
        }
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    long long* a = (long long*)calloc(n + 1, sizeof(long long));
    long long* b = (long long*)calloc(n + 1, sizeof(long long));
    long long* need = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &b[i]);
    pressure_needed(n, p, a, b, need);
    for (int i = 1; i <= n; i++) printf("%lld%c", need[i], i < n ? ' ' : '\n');
    return 0;
}
