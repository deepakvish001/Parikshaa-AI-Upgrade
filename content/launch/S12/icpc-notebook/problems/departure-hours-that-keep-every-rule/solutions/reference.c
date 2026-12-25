#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int width, links;
static int *first, *to, *after;

static int lit(int boat, int a) {
    if (a < 1) a = 1;
    if (a > width) a = width;
    return 2 * (boat * width + a - 1);
}

static void arrow(int x, int y) {
    to[links] = y;
    after[links] = first[x];
    first[x] = links++;
}

static void either(int x, int y) {
    arrow(x ^ 1, y);
    arrow(y ^ 1, x);
}

/* windows: lo, hi per boat. rules: type, u, v, s per rule. Writes the hours and returns 1, or returns 0. */
int departures(int n, int K, const int* windows, int m, const int* rules, int* hours) {
    width = K + 1;
    int total = 2 * n * width, room = 2 * (n * (width + 2) + m * K);
    links = 0;
    first = (int*)malloc(total * sizeof(int));
    to = (int*)malloc(room * sizeof(int));
    after = (int*)malloc(room * sizeof(int));
    for (int x = 0; x < total; x++) first[x] = -1;
    for (int i = 0; i < n; i++) {
        int lo = windows[2 * i], hi = windows[2 * i + 1];
        either(lit(i, lo), lit(i, lo));
        either(lit(i, hi + 1) ^ 1, lit(i, hi + 1) ^ 1);
        for (int a = 1; a < width; a++) either(lit(i, a + 1) ^ 1, lit(i, a));
    }
    for (int r = 0; r < m; r++) {
        int kind = rules[4 * r], u = rules[4 * r + 1] - 1, v = rules[4 * r + 2] - 1, s = rules[4 * r + 3];
        for (int a = 1; a <= K; a++) {
            if (kind == 1) either(lit(u, a) ^ 1, lit(v, s - a + 1) ^ 1);
            else if (kind == 2) either(lit(u, a + 1), lit(v, s - a));
            else either(lit(v, a) ^ 1, lit(u, a + s));
        }
    }
    int* low = (int*)calloc(total, sizeof(int));
    int* seen = (int*)calloc(total, sizeof(int));
    int* comp = (int*)malloc(total * sizeof(int));
    int* stack = (int*)malloc(total * sizeof(int));
    int* work = (int*)malloc(total * sizeof(int));
    for (int x = 0; x < total; x++) comp[x] = -1;
    int clock = 0, parts = 0, top = 0;
    for (int root = 0; root < total; root++) {
        if (seen[root]) continue;
        int deep = 0;
        work[deep++] = root;
        while (deep > 0) {
            int x = work[deep - 1];
            if (!seen[x]) {
                seen[x] = low[x] = ++clock;
                stack[top++] = x;
            }
            if (first[x] >= 0) {
                int y = to[first[x]];
                first[x] = after[first[x]];
                if (!seen[y]) work[deep++] = y;
                else if (comp[y] < 0 && seen[y] < low[x]) low[x] = seen[y];
                continue;
            }
            deep--;
            if (low[x] == seen[x]) {
                int y;
                do {
                    y = stack[--top];
                    comp[y] = parts;
                } while (y != x);
                parts++;
            }
            if (deep > 0 && low[x] < low[work[deep - 1]]) low[work[deep - 1]] = low[x];
        }
    }
    for (int i = 0; i < n; i++)
        for (int a = 1; a <= width; a++) {
            int x = lit(i, a);
            if (comp[x] == comp[x ^ 1]) return 0;
            if (comp[x] < comp[x ^ 1]) hours[i] = a;
        }
    return 1;
}

int main(void) {
    int n, K, m;
    if (scanf("%d %d %d", &n, &K, &m) != 3) return 0;
    static int windows[600], rules[8000], hours[300];
    for (int i = 0; i < 2 * n; i++) scanf("%d", &windows[i]);
    for (int i = 0; i < 4 * m; i++) scanf("%d", &rules[i]);
    if (!departures(n, K, windows, m, rules, hours)) {
        printf("NO\n");
    } else {
        printf("YES\n");
        for (int i = 0; i < n; i++) printf(i + 1 < n ? "%d " : "%d\n", hours[i]);
    }
    return 0;
}
