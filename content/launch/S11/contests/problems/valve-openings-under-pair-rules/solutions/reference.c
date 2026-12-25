#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *head_, *nxt_, *to_, edges_;

static void arc_add(int a, int b) {
    to_[edges_] = b;
    nxt_[edges_] = head_[a];
    head_[a] = edges_++;
}

static void either(int a, int b) {
    arc_add(a ^ 1, b);
    arc_add(b ^ 1, a);
}

static int on(int i, int level, int k) {
    if (level < 0) level = 0;
    if (level > k + 1) level = k + 1;
    return 2 * (i * (k + 2) + level);
}

/* rules[j] = {type, u, v, c}. Write n openings into values and return 1, or return 0. */
int valve_settings(int n, int k, int m, int (*rules)[4], int* values) {
    int size = 2 * n * (k + 2);
    int cap = 2 * (n * (k + 3) + m * (k + 1));
    head_ = (int*)malloc(size * sizeof(int));
    nxt_ = (int*)malloc(cap * sizeof(int));
    to_ = (int*)malloc(cap * sizeof(int));
    edges_ = 0;
    for (int x = 0; x < size; x++) head_[x] = -1;
    for (int i = 0; i < n; i++) {
        either(on(i, 0, k), on(i, 0, k));
        either(on(i, k + 1, k) ^ 1, on(i, k + 1, k) ^ 1);
        for (int level = 0; level <= k; level++) either(on(i, level + 1, k) ^ 1, on(i, level, k));
    }
    for (int j = 0; j < m; j++) {
        int type = rules[j][0], u = rules[j][1] - 1, v = rules[j][2] - 1, c = rules[j][3];
        for (int level = 0; level <= k; level++) {
            if (type == 1) either(on(u, level, k) ^ 1, on(v, c - level + 1, k) ^ 1);
            else if (type == 2) either(on(u, level + 1, k), on(v, c - level, k));
            else either(on(u, level, k) ^ 1, on(v, level - c, k));
        }
    }
    int* index = (int*)calloc(size, sizeof(int));
    int* low = (int*)calloc(size, sizeof(int));
    int* comp = (int*)malloc(size * sizeof(int));
    int* stk = (int*)malloc(size * sizeof(int));
    int* work = (int*)malloc(size * sizeof(int));
    int timer = 0, found = 0, sp = 0;
    for (int x = 0; x < size; x++) comp[x] = -1;
    for (int root = 0; root < size; root++) {
        if (index[root]) continue;
        index[root] = low[root] = ++timer;
        stk[sp++] = root;
        int top = 0;
        work[0] = root;
        while (top >= 0) {
            int x = work[top];
            if (head_[x] >= 0) {
                int y = to_[head_[x]];
                head_[x] = nxt_[head_[x]];
                if (!index[y]) {
                    index[y] = low[y] = ++timer;
                    stk[sp++] = y;
                    work[++top] = y;
                } else if (comp[y] < 0 && index[y] < low[x]) low[x] = index[y];
            } else {
                top--;
                if (top >= 0 && low[x] < low[work[top]]) low[work[top]] = low[x];
                if (low[x] == index[x]) {
                    int y;
                    do {
                        y = stk[--sp];
                        comp[y] = found;
                    } while (y != x);
                    found++;
                }
            }
        }
    }
    int ok = 1;
    for (int i = 0; i < n && ok; i++) {
        int best = 0;
        for (int level = 0; level <= k + 1; level++) {
            int x = on(i, level, k);
            if (comp[x] == comp[x ^ 1]) ok = 0;
            if (level <= k && comp[x] < comp[x ^ 1]) best = level;
        }
        values[i] = best;
    }
    free(head_); free(nxt_); free(to_); free(index); free(low); free(comp); free(stk); free(work);
    return ok;
}

int main(void) {
    int n, m, k, values[200];
    static int rules[1500][4];
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int j = 0; j < m; j++) scanf("%d %d %d %d", &rules[j][0], &rules[j][1], &rules[j][2], &rules[j][3]);
    if (!valve_settings(n, k, m, rules, values)) printf("NO\n");
    else {
        printf("YES\n");
        for (int i = 0; i < n; i++) printf("%d%c", values[i], i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
