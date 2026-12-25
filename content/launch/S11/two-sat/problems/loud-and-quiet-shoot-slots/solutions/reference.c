#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXE (1 << 21)
#define MAXV (1 << 18)
static int head[MAXV], nxt[MAXE], to[MAXE], order[20000], loud[20000], start[20000], stop[20000];
static int idx[MAXV], low_[MAXV], comp[MAXV], edge[MAXV], st[MAXV], path[MAXV];
static int edges, leaves, m;

static void add(int a, int b) {
    nxt[edges] = head[a];
    head[a] = edges;
    to[edges++] = b;
}

static void both(int a, int b) {
    add(a, b);
    add(b ^ 1, a ^ 1);
}

static int node(int tree, int k) {
    if (k < leaves) return m + 2 * (tree * leaves + k);
    if (k - leaves >= m) return -1;
    int p = order[k - leaves];
    return tree == 0 || loud[p] ? p : -1;
}

static int by_start(const void* a, const void* b) {
    return start[*(const int*)a] - start[*(const int*)b];
}

static void components(int size) {
    int clock_ = 0, found = 0, top = 0, depth = 0;
    for (int i = 0; i < size; i++) edge[i] = head[i], comp[i] = -1, idx[i] = 0;
    for (int root = 0; root < size; root++) {
        if (idx[root]) continue;
        path[depth++] = root;
        while (depth > 0) {
            int x = path[depth - 1];
            if (!idx[x]) {
                idx[x] = low_[x] = ++clock_;
                st[top++] = x;
            }
            if (edge[x] >= 0) {
                int y = to[edge[x]];
                edge[x] = nxt[edge[x]];
                if (!idx[y]) path[depth++] = y;
                else if (comp[y] < 0 && idx[y] < low_[x]) low_[x] = idx[y];
                continue;
            }
            depth--;
            if (depth > 0 && low_[x] < low_[path[depth - 1]]) low_[path[depth - 1]] = low_[x];
            if (low_[x] == idx[x]) {
                int y;
                do {
                    y = st[--top];
                    comp[y] = found;
                } while (y != x);
                found++;
            }
        }
    }
}

/* crews[5*i..5*i+4] = s1 t1 s2 t2 loud. Writes n letters into plan and returns 1, or returns 0. */
int book_slots(int n, const int* crews, char* plan) {
    static int begins[20000];
    m = 2 * n;
    for (int p = 0; p < m; p++) {
        start[p] = crews[5 * (p / 2) + 2 * (p % 2)];
        stop[p] = crews[5 * (p / 2) + 2 * (p % 2) + 1];
        loud[p] = crews[5 * (p / 2) + 4];
        order[p] = p;
    }
    qsort(order, m, sizeof(int), by_start);
    for (int i = 0; i < m; i++) begins[i] = start[order[i]];
    leaves = 1;
    while (leaves < m) leaves *= 2;
    int size = m + 4 * leaves;
    for (int i = 0; i < size; i++) head[i] = -1;
    edges = 0;
    for (int tree = 0; tree < 2; tree++)
        for (int k = 2; k < 2 * leaves; k++) {
            int child = node(tree, k);
            if (child >= 0) both(child, node(tree, k / 2));
        }
    for (int at = 0; at < m; at++) {
        int p = order[at];
        int tree = loud[p] ? 0 : 1;
        int left = 0, right = m;
        while (left < right) {
            int mid = (left + right) / 2;
            if (begins[mid] <= stop[p]) left = mid + 1;
            else right = mid;
        }
        for (int lo = leaves + at + 1, hi = leaves + left; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) {
                int other = node(tree, lo++);
                if (other >= 0) both(p, other ^ 1);
            }
            if (hi & 1) {
                int other = node(tree, --hi);
                if (other >= 0) both(p, other ^ 1);
            }
        }
    }
    components(size);
    for (int x = 0; x < size; x += 2)
        if (comp[x] == comp[x + 1]) return 0;
    for (int i = 0; i < n; i++) plan[i] = comp[2 * i] < comp[2 * i + 1] ? 'A' : 'B';
    plan[n] = 0;
    return 1;
}

int main(void) {
    static int crews[50000];
    static char plan[10005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < 5 * n; i++) scanf("%d", &crews[i]);
    if (book_slots(n, crews, plan)) printf("YES\n%s\n", plan);
    else puts("NO");
    return 0;
}
