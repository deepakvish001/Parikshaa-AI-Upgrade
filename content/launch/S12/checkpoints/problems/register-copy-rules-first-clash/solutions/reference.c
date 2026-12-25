#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[16][30000], weight_of[16][30000];
static long long gap[16][30000];

static int root_of(int k, int x, long long* total) {
    *total = 0;
    while (parent[k][x] != x) {
        int p = parent[k][x];
        if (parent[k][p] != p) {
            gap[k][x] += gap[k][p];
            parent[k][x] = parent[k][p];
        }
        *total += gap[k][x];
        x = parent[k][x];
    }
    return x;
}

/* rules holds a, b, len, d for each of the q rules. Returns t and writes f. */
int first_clash(int n, int q, const int* rules, int* f) {
    for (int k = 0; k < 16; k++)
        for (int i = 0; i < n; i++) {
            parent[k][i] = i;
            weight_of[k][i] = 1;
        }
    int free_pages = n;
    int level_of[100], xs[100], ys[100];
    for (int number = 0; number < q; number++) {
        int a = rules[4 * number] - 1, b = rules[4 * number + 1] - 1, len = rules[4 * number + 2];
        long long d = rules[4 * number + 3];
        int before = free_pages, k = 0;
        while ((2 << k) <= len) k++;
        int tail = len - (1 << k), top = 0;
        level_of[top] = k;
        xs[top] = a;
        ys[top++] = b;
        level_of[top] = k;
        xs[top] = a + tail;
        ys[top++] = b + tail;
        while (top > 0) {
            top--;
            int level = level_of[top], x = xs[top], y = ys[top];
            long long px, py;
            int rx = root_of(level, x, &px), ry = root_of(level, y, &py);
            long long need = d + px - py;
            if (rx == ry) {
                if (need != 0) {
                    *f = before;
                    return number + 1;
                }
                continue;
            }
            if (weight_of[level][rx] < weight_of[level][ry]) {
                int s = rx;
                rx = ry;
                ry = s;
                need = -need;
            }
            parent[level][ry] = rx;
            gap[level][ry] = need;
            weight_of[level][rx] += weight_of[level][ry];
            if (level == 0) {
                free_pages--;
            } else {
                int half = 1 << (level - 1);
                level_of[top] = level - 1;
                xs[top] = x;
                ys[top++] = y;
                level_of[top] = level - 1;
                xs[top] = x + half;
                ys[top++] = y + half;
            }
        }
    }
    *f = free_pages;
    return 0;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* rules = (int*)malloc(4 * q * sizeof(int));
    for (int i = 0; i < 4 * q; i++) scanf("%d", &rules[i]);
    int f;
    int t = first_clash(n, q, rules, &f);
    printf("%d %d\n", t, f);
    free(rules);
    return 0;
}
