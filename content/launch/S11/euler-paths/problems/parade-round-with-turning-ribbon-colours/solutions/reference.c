#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root_of[50000];

static int find_root(int x) {
    while (root_of[x] != x) x = root_of[x] = root_of[root_of[x]];
    return x;
}
/* Lane i + 1 joins a[i] and b[i] with colour[i]. Write the m lane numbers into order and return m, or return 0. */
int alternating_round(int n, int m, const int* a, const int* b, const char* colour, int* order) {
    static int head[2][30001], count[2][30001], next_end[100000], mate[100000];
    for (int v = 1; v <= n; v++) head[0][v] = head[1][v] = -1;
    for (int e = 2 * m - 1; e >= 0; e--) {
        int v = e % 2 ? b[e / 2] : a[e / 2];
        int side = colour[e / 2] == 'R' ? 0 : 1;
        next_end[e] = head[side][v];
        head[side][v] = e;
        count[side][v]++;
    }
    for (int i = 0; i < m; i++) root_of[i] = i;
    for (int v = 1; v <= n; v++) {
        if (count[0][v] != count[1][v]) return 0;
        for (int r = head[0][v], s = head[1][v]; r >= 0; r = next_end[r], s = next_end[s]) {
            mate[r] = s;
            mate[s] = r;
            int x = find_root(r >> 1);
            root_of[x] = find_root(s >> 1);
        }
    }
    for (int v = 1; v <= n; v++) {
        int first = head[0][v];
        if (first < 0) continue;
        for (int r = next_end[first]; r >= 0; r = next_end[r]) {
            int x = find_root(r >> 1), y = find_root(first >> 1);
            if (x != y) {
                int partner = mate[first], other = mate[r];
                mate[first] = other;
                mate[other] = first;
                mate[r] = partner;
                mate[partner] = r;
                root_of[x] = y;
            }
        }
    }
    for (int i = 0; i < m; i++)
        if (find_root(i) != find_root(0)) return 0;
    int size = 0, end = 0;
    do {
        order[size++] = (end >> 1) + 1;
        end = mate[end ^ 1];
    } while (end != 0);
    return size;
}

int main(void) {
    static int a[50000], b[50000], order[50000];
    static char colour[50000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %c", &a[i], &b[i], &colour[i]);
    int size = alternating_round(n, m, a, b, colour, order);
    if (size == 0) {
        printf("NO\n");
    } else {
        printf("YES\n");
        for (int i = 0; i < size; i++) printf("%d%c", order[i], i + 1 < size ? ' ' : '\n');
    }
    return 0;
}
