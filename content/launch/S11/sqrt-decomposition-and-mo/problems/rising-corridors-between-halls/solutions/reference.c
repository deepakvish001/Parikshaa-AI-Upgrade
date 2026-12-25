#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define V 10001
#define S 100

typedef struct { int one[V]; int block[V / S + 1]; } Table;

static void put(Table* t, int v, int by) {
    t->one[v] += by;
    t->block[v / S] += by;
}

static void tell(Table** told, int* times, const int* head, int* end, int u, Table* t) {
    if (end[u] > head[u] && told[end[u] - 1] == t) times[end[u] - 1]++;
    else {
        told[end[u]] = t;
        times[end[u]++] = 1;
    }
}

static int above(const Table* t, int x) {
    int s = 0, cut = x / S;
    for (int b = cut + 1; b <= (V - 1) / S; b++) s += t->block[b];
    for (int v = x + 1; v < V && v < (cut + 1) * S; v++) s += t->one[v];
    return s;
}

static int below(const Table* t, int x) {
    int s = 0, cut = x / S;
    for (int b = 0; b < cut; b++) s += t->block[b];
    for (int v = cut * S; v < x; v++) s += t->one[v];
    return s;
}

/* value[v] is the coin of hall v. Corridor i goes from[i] -> to[i]; change j is (x[j], w[j]); writes out[j]. */
void rising_counts(int n, const int* start, int m, const int* from, const int* to, int q, const int* x, const int* w, long long* out) {
    int* value = (int*)malloc((n + 1) * sizeof(int));
    memcpy(value, start, (n + 1) * sizeof(int));
    int* out_start = (int*)calloc(n + 2, sizeof(int));
    int* in_start = (int*)calloc(n + 2, sizeof(int));
    int* out_at = (int*)malloc((n + 2) * sizeof(int));
    int* in_at = (int*)malloc((n + 2) * sizeof(int));
    int* ahead = (int*)malloc(m * sizeof(int));
    int* behind = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) {
        out_start[from[i] + 1]++;
        in_start[to[i] + 1]++;
    }
    for (int v = 1; v <= n + 1; v++) {
        out_start[v] += out_start[v - 1];
        in_start[v] += in_start[v - 1];
    }
    memcpy(out_at, out_start, (n + 2) * sizeof(int));
    memcpy(in_at, in_start, (n + 2) * sizeof(int));
    for (int i = 0; i < m; i++) {
        ahead[out_at[from[i]]++] = to[i];
        behind[in_at[to[i]]++] = from[i];
    }
    int root = 1;
    while ((root + 1) * (root + 1) <= m) root++;
    int limit = 2 * root + 1;
    Table** out_table = (Table**)calloc(n + 1, sizeof(Table*));
    Table** in_table = (Table**)calloc(n + 1, sizeof(Table*));
    Table** told = (Table**)malloc(2 * m * sizeof(Table*));
    int* times = (int*)calloc(2 * m, sizeof(int));
    int* head = (int*)calloc(n + 2, sizeof(int));
    for (int h = 1; h <= n; h++) {
        if (out_start[h + 1] - out_start[h] + in_start[h + 1] - in_start[h] <= limit) continue;
        out_table[h] = (Table*)calloc(1, sizeof(Table));
        in_table[h] = (Table*)calloc(1, sizeof(Table));
        for (int k = out_start[h]; k < out_start[h + 1]; k++) {
            put(out_table[h], value[ahead[k]], 1);
            head[ahead[k] + 1]++;
        }
        for (int k = in_start[h]; k < in_start[h + 1]; k++) {
            put(in_table[h], value[behind[k]], 1);
            head[behind[k] + 1]++;
        }
    }
    for (int v = 1; v <= n + 1; v++) head[v] += head[v - 1];
    memcpy(out_at, head, (n + 2) * sizeof(int));
    for (int h = 1; h <= n; h++) {
        if (!out_table[h]) continue;
        for (int k = out_start[h]; k < out_start[h + 1]; k++) tell(told, times, head, out_at, ahead[k], out_table[h]);
        for (int k = in_start[h]; k < in_start[h + 1]; k++) tell(told, times, head, out_at, behind[k], in_table[h]);
    }
    long long rising = 0;
    for (int i = 0; i < m; i++) rising += value[to[i]] > value[from[i]];
    for (int j = 0; j < q; j++) {
        int v = x[j], now = w[j], old = value[v];
        if (out_table[v]) {
            rising += above(out_table[v], now) + below(in_table[v], now) - above(out_table[v], old) - below(in_table[v], old);
        } else {
            for (int k = out_start[v]; k < out_start[v + 1]; k++) rising += (value[ahead[k]] > now) - (value[ahead[k]] > old);
            for (int k = in_start[v]; k < in_start[v + 1]; k++) rising += (value[behind[k]] < now) - (value[behind[k]] < old);
        }
        value[v] = now;
        for (int k = head[v]; k < out_at[v]; k++) {
            put(told[k], old, -times[k]);
            put(told[k], now, times[k]);
        }
        out[j] = rising;
    }
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    static int value[10001], from[45000], to[45000], x[30000], w[30000];
    static long long out[30000];
    for (int i = 1; i <= n; i++) scanf("%d", &value[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &x[i], &w[i]);
    rising_counts(n, value, m, from, to, q, x, w, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
