#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *head, *nxt, *to, *last, *lnk;
static int arcs = 0;

static void arc(int x, int y) {
    to[arcs] = y;
    nxt[arcs] = head[x];
    head[x] = arcs++;
}

static void imply(int x, int y) {
    arc(x, y);
    arc(y ^ 1, x ^ 1);
}
/* h[4*i .. 4*i+3] = r1, p1, r2, p2. Write n letters and a zero to out and return 1, or return 0 if it cannot be done. */
int place_snakes(int n, const int* h, char* out) {
    head = malloc(10 * n * sizeof(int));
    nxt = malloc(24 * n * sizeof(int));
    to = malloc(24 * n * sizeof(int));
    for (int i = 0; i < 10 * n; i++) head[i] = -1;
    last = malloc(200002 * sizeof(int));
    lnk = malloc(4 * n * sizeof(int));
    for (int i = 0; i < 200002; i++) last[i] = -1;
    for (int i = 0; i < n; i++)
        for (int c = 0; c < 2; c++)
            for (int s = 0; s < 2; s++) {
                int key = s * 100001 + h[4 * i + 2 * c + s], slot = 4 * i + 2 * c + s;
                lnk[slot] = last[key];
                last[key] = slot;
            }
    int size = 2 * n;
    for (int key = 0; key < 200002; key++) {
        if (last[key] < 0 || lnk[last[key]] < 0) continue;
        int used = -1;
        for (int slot = last[key]; slot >= 0; slot = lnk[slot]) {
            int literal = slot / 2, now = size;
            size += 2;
            imply(literal, now);
            if (used >= 0) {
                imply(used, now);
                imply(used, literal ^ 1);
            }
            used = now;
        }
    }
    int* index = calloc(size, sizeof(int));
    int* low = calloc(size, sizeof(int));
    int* comp = malloc(size * sizeof(int));
    int* edge = malloc(size * sizeof(int));
    int* stack = malloc(size * sizeof(int));
    int* work = malloc(size * sizeof(int));
    for (int i = 0; i < size; i++) {
        comp[i] = -1;
        edge[i] = head[i];
    }
    int timer = 0, comps = 0, top = 0, deep = 0;
    for (int root = 0; root < size; root++) {
        if (index[root] > 0) continue;
        index[root] = low[root] = ++timer;
        stack[top++] = root;
        work[deep++] = root;
        while (deep > 0) {
            int x = work[deep - 1];
            if (edge[x] >= 0) {
                int y = to[edge[x]];
                edge[x] = nxt[edge[x]];
                if (index[y] == 0) {
                    index[y] = low[y] = ++timer;
                    stack[top++] = y;
                    work[deep++] = y;
                } else if (comp[y] < 0 && index[y] < low[x]) {
                    low[x] = index[y];
                }
                continue;
            }
            deep--;
            if (deep > 0 && low[x] < low[work[deep - 1]]) low[work[deep - 1]] = low[x];
            if (low[x] == index[x]) {
                while (1) {
                    int y = stack[--top];
                    comp[y] = comps;
                    if (y == x) break;
                }
                comps++;
            }
        }
    }
    for (int i = 0; i < n; i++) {
        if (comp[2 * i] == comp[2 * i + 1]) return 0;
        out[i] = comp[2 * i] < comp[2 * i + 1] ? 'A' : 'B';
    }
    out[n] = 0;
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* h = malloc(4 * n * sizeof(int));
    for (int i = 0; i < 4 * n; i++) scanf("%d", &h[i]);
    char* out = malloc(n + 1);
    if (place_snakes(n, h, out)) printf("YES\n%s\n", out);
    else printf("NO\n");
    return 0;
}
