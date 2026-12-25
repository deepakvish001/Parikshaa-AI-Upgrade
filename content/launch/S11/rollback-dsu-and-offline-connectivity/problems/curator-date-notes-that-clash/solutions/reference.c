#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[35005], sz[35005], bad[35005], child[80000], above[80000];
static long long step[35005], year = 0;
static int depth = 0, asked = 0;
static int heads[140005], follow[1200000], held[1200000], used = 0;

static int find_root(int x) {
    year = 0;
    while (parent[x] != x) {
        year += step[x];
        x = parent[x];
    }
    return x;
}

static void add_note(int u, int v, int d) {
    int a = find_root(u);
    long long yearU = year;
    int b = find_root(v);
    long long yearV = year;
    if (a == b) {
        if (yearV - yearU != d) {
            bad[a]++;
            child[depth] = 0;
            above[depth++] = a;
        }
        return;
    }
    long long shift = yearU + d - yearV;
    if (sz[a] < sz[b]) {
        int t = a;
        a = b;
        b = t;
        shift = -shift;
    }
    parent[b] = a;
    step[b] = shift;
    sz[a] += sz[b];
    bad[a] += bad[b];
    child[depth] = b;
    above[depth++] = a;
}

static void place(int node, int low, int high, int first, int last, int line) {
    if (first <= low && high <= last) {
        held[used] = line;
        follow[used] = heads[node];
        heads[node] = ++used;
        return;
    }
    int mid = (low + high) / 2;
    if (first <= mid) place(2 * node, low, mid, first, last, line);
    if (last > mid) place(2 * node + 1, mid + 1, high, first, last, line);
}

static void walk(int node, int low, int high, const char* kind, const int* a, const int* b, const int* d,
                 int* state, long long* value) {
    int mark = depth;
    for (int i = heads[node]; i; i = follow[i - 1]) {
        int line = held[i - 1];
        add_note(a[line], b[line], d[line]);
    }
    if (low < high) {
        int mid = (low + high) / 2;
        walk(2 * node, low, mid, kind, a, b, d, state, value);
        walk(2 * node + 1, mid + 1, high, kind, a, b, d, state, value);
    } else if (kind[low] == '?') {
        int x = find_root(a[low]);
        long long yearU = year;
        int y = find_root(b[low]);
        state[asked] = x != y ? 2 : bad[x] ? 1 : 0;
        value[asked++] = year - yearU;
    }
    while (depth > mark) {
        int c = child[--depth];
        int root = above[depth];
        if (c == 0) bad[root]--;
        else {
            parent[c] = c;
            step[c] = 0;
            sz[root] -= sz[c];
            bad[root] -= bad[c];
        }
    }
}
/* Line i is kind[i] with a[i], b[i], d[i]; for '-', a[i] is the note number j.
   For the t-th '?' line write state[t] (0 number, 1 clash, 2 unknown) and value[t]. Return the number of '?' lines. */
int date_notes(int n, int q, const char* kind, const int* a, const int* b, const int* d, int* state, long long* value) {
    static int start[35005], stop[35005];
    int notes = 0;
    for (int i = 0; i < q; i++) {
        if (kind[i] == '+') {
            start[notes] = i;
            stop[notes++] = q;
        } else if (kind[i] == '-') {
            stop[a[i] - 1] = i;
        }
    }
    for (int j = 0; j < notes; j++) place(1, 0, q - 1, start[j], stop[j] - 1, start[j]);
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        sz[i] = 1;
    }
    walk(1, 0, q - 1, kind, a, b, d, state, value);
    return asked;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char* kind = (char*)malloc(q);
    int* a = (int*)calloc(q, sizeof(int));
    int* b = (int*)calloc(q, sizeof(int));
    int* d = (int*)calloc(q, sizeof(int));
    int* state = (int*)calloc(q, sizeof(int));
    long long* value = (long long*)calloc(q, sizeof(long long));
    for (int i = 0; i < q; i++) {
        scanf(" %c %d", &kind[i], &a[i]);
        if (kind[i] != '-') scanf("%d", &b[i]);
        if (kind[i] == '+') scanf("%d", &d[i]);
    }
    int asks = date_notes(n, q, kind, a, b, d, state, value);
    for (int t = 0; t < asks; t++) {
        if (state[t] == 1) printf("clash\n");
        else if (state[t] == 2) printf("unknown\n");
        else printf("%lld\n", value[t]);
    }
    return 0;
}
