#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;

static u64 mix(u64 x) {
    x += 0x9E3779B97F4A7C15ULL;
    x = (x ^ (x >> 30)) * 0xBF58476D1CE4E5B9ULL;
    x = (x ^ (x >> 27)) * 0x94D049BB133111EBULL;
    return x ^ (x >> 31);
}

static int least_turn(const u64* ring, int m) {
    int i = 0, j = 1, k = 0;
    while (i < m && j < m && k < m) {
        u64 a = ring[(i + k) % m], b = ring[(j + k) % m];
        if (a == b) {
            k++;
            continue;
        }
        if (a > b) i += k + 1;
        else j += k + 1;
        if (i == j) j++;
        k = 0;
    }
    return m ? (i < j ? i : j) : 0;
}

/* the drawing's code: the smallest over its centres; adj of v is list[off[v]] .. list[off[v + 1] - 1] */
static u64 drawing_code(int n, const int* off, const int* list) {
    static int left[20005], layer[20005], following[20005], above[20005], order[20005];
    static u64 name[20005], ring[20005];
    int size = 0, remain = n;
    u64 best = ~0ULL;
    for (int v = 1; v <= n; v++) {
        left[v] = off[v + 1] - off[v];
        if (left[v] <= 1) layer[size++] = v;
    }
    while (remain > 2) {
        remain -= size;
        int next = 0;
        for (int i = 0; i < size; i++)
            for (int e = off[layer[i]]; e < off[layer[i] + 1]; e++)
                if (--left[list[e]] == 1) following[next++] = list[e];
        memcpy(layer, following, next * sizeof(int));
        size = next;
    }
    for (int c = 0; c < size; c++) {
        int root = layer[c], tail = 1;
        order[0] = root;
        above[root] = 0;
        for (int i = 0; i < tail; i++) {
            int v = order[i];
            for (int e = off[v]; e < off[v + 1]; e++)
                if (list[e] != above[v]) above[list[e]] = v, order[tail++] = list[e];
        }
        for (int i = n - 1; i > 0; i--) {
            int v = order[i], d = off[v + 1] - off[v], at = 0;
            while (list[off[v] + at] != above[v]) at++;
            u64 code = 1;
            for (int s = 1; s < d; s++) code = mix(code * 1000003ULL + name[list[off[v] + (at + s) % d]]);
            name[v] = mix(code);
        }
        int m = off[root + 1] - off[root];
        for (int s = 0; s < m; s++) ring[s] = name[list[off[root] + s]];
        int turn = least_turn(ring, m);
        u64 code = 2;
        for (int s = 0; s < m; s++) code = mix(code * 1000003ULL + ring[(turn + s) % m]);
        if (code < best) best = code;
    }
    return best;
}

int same_drawing(int n, const int* off_first, const int* first, const int* off_second, const int* second) {
    return drawing_code(n, off_first, first) == drawing_code(n, off_second, second);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static int off[2][20005], list[2][40005];
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int side = 0; side < 2; side++) {
            int used = 0;
            for (int v = 1; v <= n; v++) {
                int d;
                scanf("%d", &d);
                off[side][v] = used;
                while (d--) scanf("%d", &list[side][used++]);
            }
            off[side][n + 1] = used;
        }
        puts(same_drawing(n, off[0], list[0], off[1], list[1]) ? "YES" : "NO");
    }
    return 0;
}
