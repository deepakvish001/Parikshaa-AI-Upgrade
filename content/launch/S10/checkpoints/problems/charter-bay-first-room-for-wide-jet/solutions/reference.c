#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent_of[40005], block[40005], top[40005], is_open[40005];
static int left_child[40005], right_child[40005], depth_of[40005];
static const int* need;
static int* answer;

static int find_root(int v) {
    while (parent_of[v] != v) {
        parent_of[v] = parent_of[parent_of[v]];
        v = parent_of[v];
    }
    return v;
}

static int merge(int a, int b) {
    if (a < 0) return b;
    if (b < 0) return a;
    if (need[a] > need[b]) {
        int swap = a;
        a = b;
        b = swap;
    }
    right_child[a] = merge(right_child[a], b);
    if (left_child[a] < 0 || depth_of[left_child[a]] < depth_of[right_child[a]]) {
        int swap = left_child[a];
        left_child[a] = right_child[a];
        right_child[a] = swap;
    }
    depth_of[a] = right_child[a] < 0 ? 1 : depth_of[right_child[a]] + 1;
    return a;
}

static void open_stand(int v, int t) {
    is_open[v] = 1;
    int root = v;
    for (int d = -1; d <= 1; d += 2) {
        if (!is_open[v + d]) continue;
        int other = find_root(v + d);
        if (block[other] > block[root]) {
            int swap = root;
            root = other;
            other = swap;
        }
        parent_of[other] = root;
        block[root] += block[other];
        top[root] = merge(top[root], top[other]);
    }
    while (top[root] >= 0 && need[top[root]] <= block[root]) {
        answer[top[root]] = t;
        top[root] = merge(left_child[top[root]], right_child[top[root]]);
    }
}

/* s is the row at minute 0, a the departures, (x[j], k[j]) the questions. Writes the minutes into out. */
void first_room(int n, const char* s, int m, const int* a, int q, const int* x, const int* k, int* out) {
    need = k;
    answer = out;
    for (int v = 0; v < n + 2; v++) {
        parent_of[v] = v;
        block[v] = 1;
        top[v] = -1;
        is_open[v] = 0;
    }
    for (int j = 0; j < q; j++) {
        out[j] = -1;
        left_child[j] = -1;
        right_child[j] = -1;
        depth_of[j] = 1;
        top[x[j]] = merge(top[x[j]], j);
    }
    for (int v = 1; v <= n; v++)
        if (s[v - 1] == '0') open_stand(v, 0);
    for (int t = 1; t <= m; t++) open_stand(a[t - 1], t);
}

int main(void) {
    static char s[40005];
    static int a[40005], x[40005], k[40005], out[40005];
    int n, m, q;
    if (scanf("%d %d %d %s", &n, &m, &q, s) != 4) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &x[j], &k[j]);
    first_room(n, s, m, a, q, x, k, out);
    for (int j = 0; j < q; j++) printf("%d%c", out[j], j + 1 < q ? ' ' : '\n');
    return 0;
}
