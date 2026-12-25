#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *head, *to, *link_, edge_count, edge_room;
static void arc(int u, int v) {
    if (edge_count == edge_room) {
        edge_room *= 2;
        to = realloc(to, edge_room * sizeof(int));
        link_ = realloc(link_, edge_room * sizeof(int));
    }
    to[edge_count] = v;
    link_[edge_count] = head[u];
    head[u] = edge_count++;
}
static void implies(int u, int v) {
    arc(u, v);
    arc(v ^ 1, u ^ 1);
}
static int lower_(const int* a, int n, int key) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
static int by_key(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}
/* Writes '1' / '2' into plan and returns 1, or returns 0 when there is no plan. */
int plan_announcements(int n, const int* p, const int* q, const int* d, char* plan) {
    int total = 2 * n;
    int *begin = malloc(total * sizeof(int)), *finish = malloc(total * sizeof(int));
    int *order = malloc(total * sizeof(int)), *starts = malloc(total * sizeof(int)), *place = malloc(total * sizeof(int));
    long long* keys = malloc(total * sizeof *keys);
    for (int i = 0; i < n; i++) {
        begin[2 * i] = p[i];
        begin[2 * i + 1] = q[i];
        finish[2 * i] = p[i] + d[i];
        finish[2 * i + 1] = q[i] + d[i];
    }
    for (int x = 0; x < total; x++) keys[x] = (long long)begin[x] * total + x;
    qsort(keys, total, sizeof *keys, by_key);
    for (int k = 0; k < total; k++) {
        order[k] = keys[k] % total;
        starts[k] = begin[order[k]];
        place[order[k]] = k;
    }
    int size = 1;
    while (size < total) size *= 2;
    int count = total + 4 * size;
    head = malloc(count * sizeof(int));
    memset(head, -1, count * sizeof(int));
    edge_count = 0;
    edge_room = 1 << 16;
    to = malloc(edge_room * sizeof(int));
    link_ = malloc(edge_room * sizeof(int));
    for (int node = 2; node < 2 * size; node++) implies(total + 2 * (node / 2), total + 2 * node);
    for (int k = 0; k < total; k++) implies(total + 2 * (size + k), order[k] ^ 1);
    for (int x = 0; x < total; x++) {
        int lo = lower_(starts, total, begin[x]), hi = lower_(starts, total, finish[x]);
        int cut = lo, a = place[x], b = place[x ^ 1];
        int skips[3] = {a < b ? a : b, a < b ? b : a, hi};
        for (int s = 0; s < 3; s++) {
            int left = cut + size, right = (skips[s] < hi ? skips[s] : hi) + size;
            while (left < right) {
                if (left & 1) implies(x, total + 2 * left++);
                if (right & 1) implies(x, total + 2 * --right);
                left /= 2;
                right /= 2;
            }
            if (skips[s] + 1 > cut) cut = skips[s] + 1;
        }
    }
    int *index = calloc(count, sizeof(int)), *low = malloc(count * sizeof(int)), *comp = malloc(count * sizeof(int));
    int *stk = malloc(count * sizeof(int)), *work = malloc(count * sizeof(int)), *edge = malloc(count * sizeof(int));
    memcpy(edge, head, count * sizeof(int));
    memset(comp, -1, count * sizeof(int));
    int timer = 0, parts = 0, top = 0, depth = 0;
    for (int root = 0; root < count; root++) {
        if (index[root]) continue;
        index[root] = low[root] = ++timer;
        stk[top++] = root;
        work[depth++] = root;
        while (depth) {
            int v = work[depth - 1];
            if (edge[v] >= 0) {
                int u = to[edge[v]];
                edge[v] = link_[edge[v]];
                if (!index[u]) {
                    index[u] = low[u] = ++timer;
                    stk[top++] = u;
                    work[depth++] = u;
                } else if (comp[u] < 0 && index[u] < low[v]) {
                    low[v] = index[u];
                }
                continue;
            }
            depth--;
            if (depth && low[v] < low[work[depth - 1]]) low[work[depth - 1]] = low[v];
            if (low[v] == index[v]) {
                int u;
                do {
                    u = stk[--top];
                    comp[u] = parts;
                } while (u != v);
                parts++;
            }
        }
    }
    for (int i = 0; i < n; i++) {
        if (comp[2 * i] == comp[2 * i + 1]) return 0;
        plan[i] = comp[2 * i] < comp[2 * i + 1] ? '1' : '2';
    }
    plan[n] = 0;
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *p = malloc(n * sizeof(int)), *q = malloc(n * sizeof(int)), *d = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &p[i], &q[i], &d[i]);
    char* plan = calloc(n + 1, 1);
    if (plan_announcements(n, p, q, d, plan)) printf("YES\n%s\n", plan);
    else printf("NO\n");
    return 0;
}
