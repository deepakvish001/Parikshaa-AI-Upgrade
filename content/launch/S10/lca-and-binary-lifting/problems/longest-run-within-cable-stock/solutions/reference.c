#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int total_poles;
static int place[40005], node_at[40005], far_of[40005], fen[40005], low[17][40005];

static int span(int x, int y) {
    if (x == y) return 0;
    if (x > y) { int t = x; x = y; y = t; }
    int k = 31 - __builtin_clz(y - x);
    int a = low[k][x + 1], b = low[k][y - (1 << k) + 1];
    return far_of[node_at[x]] + far_of[node_at[y]] - 2 * far_of[node_at[a < b ? a : b]];
}

static void mark(int x, int delta) {
    for (int i = x + 1; i <= total_poles; i += i & -i) fen[i] += delta;
}

static int before(int x) {
    int total = 0;
    for (; x > 0; x &= x - 1) total += fen[x];
    return total;
}

static int nth(int k) {
    int pos = 0;
    for (int bit = 1 << 16; bit > 0; bit >>= 1)
        if (pos + bit <= total_poles && fen[pos + bit] < k) {
            pos += bit;
            k -= fen[pos];
        }
    return pos;
}

static int extra(int x, int others) {
    if (others == 0) return 0;
    int r = before(x);
    int left = nth(r > 0 ? r : others), right = nth(r < others ? r + 1 : 1);
    return span(left, x) + span(x, right) - span(left, right);
}

/* parent[i], length[i] describe the line above pole i (i = 2..n). Returns the size and writes the start. */
int longest_run(int n, const int* parent, const int* length, int budget, int m, const int* request, int* start) {
    static int size[40005], room[40005], copies[40005];
    total_poles = n;
    for (int i = 1; i <= n; i++) size[i] = 1;
    place[1] = 0;
    room[1] = 1;
    node_at[0] = 1;
    far_of[1] = 0;
    low[0][0] = 0;
    for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
    for (int i = 2; i <= n; i++) {
        int p = parent[i];
        far_of[i] = far_of[p] + length[i];
        place[i] = room[p];
        room[p] += size[i];
        room[i] = place[i] + 1;
        node_at[place[i]] = i;
        low[0][place[i]] = place[p];
    }
    for (int k = 1; (1 << k) <= n; k++)
        for (int i = 0; i + (1 << k) <= n; i++) {
            int a = low[k - 1][i], b = low[k - 1][i + (1 << (k - 1))];
            low[k][i] = a < b ? a : b;
        }
    int present = 0, best = 0, first = 0;
    long long circle = 0;
    for (int last = 0; last < m; last++) {
        int x = place[request[last]];
        if (copies[x] == 0) {
            circle += extra(x, present);
            mark(x, 1);
            present++;
        }
        copies[x]++;
        while (circle > 2LL * budget) {
            int y = place[request[first++]];
            if (--copies[y] == 0) {
                mark(y, -1);
                present--;
                circle -= extra(y, present);
            }
        }
        if (last - first + 1 > best) {
            best = last - first + 1;
            *start = first + 1;
        }
    }
    return best;
}

int main(void) {
    static int parent[40005], length[40005], request[40005];
    int n, m, budget;
    if (scanf("%d %d %d", &n, &m, &budget) != 3) return 0;
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &length[i]);
    for (int j = 0; j < m; j++) scanf("%d", &request[j]);
    int start = 0;
    int best = longest_run(n, parent, length, budget, m, request, &start);
    printf("%d %d\n", best, start);
    return 0;
}
