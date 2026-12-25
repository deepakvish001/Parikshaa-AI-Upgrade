#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int near_of[20005][4], near_count[20005], mate_of[20005], owner_of[20005], layer_of[20005], ptr_of[20005];
static int after_of[20005][4], after_count[20005], order_of[20005], low_of[20005], comp_of[20005], stack_of[20005], members[20005];
static unsigned long long* reach_of[20005];
static int clock_now, top, groups, words;
static long long total;

static int climb(int u) {
    for (; ptr_of[u] < near_count[u]; ptr_of[u]++) {
        int v = near_of[u][ptr_of[u]], z = owner_of[v];
        if (z < 0 || (layer_of[z] == layer_of[u] + 1 && climb(z))) {
            mate_of[u] = v;
            owner_of[v] = u;
            return 1;
        }
    }
    layer_of[u] = -1;
    return 0;
}

static void walk(int u) {
    order_of[u] = low_of[u] = ++clock_now;
    stack_of[top++] = u;
    for (int i = 0; i < after_count[u]; i++) {
        int v = after_of[u][i];
        if (!order_of[v]) {
            walk(v);
            if (low_of[v] < low_of[u]) low_of[u] = low_of[v];
        } else if (comp_of[v] < 0 && order_of[v] < low_of[u]) {
            low_of[u] = order_of[v];
        }
    }
    if (low_of[u] != order_of[u]) return;
    int name = groups++, size = 0;
    unsigned long long* bits = (unsigned long long*)calloc(words, sizeof(unsigned long long));
    for (;;) {
        int x = stack_of[--top];
        comp_of[x] = name;
        members[size++] = x;
        bits[x >> 6] |= (unsigned long long)1 << (x & 63);
        if (x == u) break;
    }
    for (int i = 0; i < size; i++) {
        int x = members[i];
        for (int e = 0; e < after_count[x]; e++) {
            int g = comp_of[after_of[x][e]];
            if (g != name)
                for (int j = 0; j < words; j++) bits[j] |= reach_of[g][j];
        }
    }
    reach_of[name] = bits;
    long long reached = 0;
    for (int j = 0; j < words; j++) reached += __builtin_popcountll(bits[j]);
    total += size * reached;
}
/* floor has h strings of '.' and '#'. Returns the number of pairs, or -1. */
long long good_spots(int h, int w, char floor_[][205]) {
    static int id[40005], queue[20005];
    int darks = 0, lights = 0;
    for (int r = 0; r < h; r++)
        for (int c = 0; c < w; c++) {
            id[r * w + c] = -1;
            if (floor_[r][c] == '.') id[r * w + c] = (r + c) % 2 == 0 ? darks++ : lights++;
        }
    if (darks != lights) return -1;
    int n = darks;
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int r = 0; r < h; r++)
        for (int c = 0; c < w; c++) {
            if (floor_[r][c] != '.' || (r + c) % 2) continue;
            int u = id[r * w + c];
            near_count[u] = 0;
            for (int d = 0; d < 4; d++) {
                int x = r + dr[d], y = c + dc[d];
                if (x >= 0 && x < h && y >= 0 && y < w && id[x * w + y] >= 0) near_of[u][near_count[u]++] = id[x * w + y];
            }
        }
    for (int u = 0; u < n; u++) mate_of[u] = owner_of[u] = -1;
    int matched = 0;
    for (;;) {
        int tail = 0;
        for (int u = 0; u < n; u++) {
            layer_of[u] = -1;
            ptr_of[u] = 0;
            if (mate_of[u] < 0) {
                layer_of[u] = 0;
                queue[tail++] = u;
            }
        }
        for (int i = 0; i < tail; i++)
            for (int e = 0; e < near_count[queue[i]]; e++) {
                int z = owner_of[near_of[queue[i]][e]];
                if (z >= 0 && layer_of[z] < 0) {
                    layer_of[z] = layer_of[queue[i]] + 1;
                    queue[tail++] = z;
                }
            }
        int gained = 0;
        for (int u = 0; u < n; u++)
            if (mate_of[u] < 0 && climb(u)) gained++;
        if (!gained) break;
        matched += gained;
    }
    if (matched < n) return -1;
    for (int u = 0; u < n; u++) {
        after_count[u] = 0;
        order_of[u] = 0;
        comp_of[u] = -1;
        for (int e = 0; e < near_count[u]; e++) {
            int z = owner_of[near_of[u][e]];
            if (z != u) after_of[u][after_count[u]++] = z;
        }
    }
    words = (n + 63) / 64;
    total = 0;
    for (int u = 0; u < n; u++)
        if (!order_of[u]) walk(u);
    return total;
}

int main(void) {
    int h, w;
    if (scanf("%d %d", &h, &w) != 2) return 0;
    static char floor_[205][205];
    for (int r = 0; r < h; r++) scanf("%204s", floor_[r]);
    printf("%lld\n", good_spots(h, w, floor_));
    return 0;
}
