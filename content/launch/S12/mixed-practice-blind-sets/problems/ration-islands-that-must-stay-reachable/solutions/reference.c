#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int group_[30005];
static int head[30005], nx[100005], to[100005], cnt[30005], tin[30005], low[30005];
static int par[30005], via_[30005], cur[30005], st[30005], np_[30005], nv_[30005], degree[30005];

static int find_group(int x) {
    while (group_[x] != x) x = group_[x] = group_[group_[x]];
    return x;
}

/* marked: k ration islands; causeway i joins eu[i] and ev[i]. Returns the number of new causeways. */
int new_causeways(int n, int k, const int* marked, int m, const int* eu, const int* ev) {
    for (int i = 0; i <= n; i++) {
        head[i] = -1;
        group_[i] = i;
    }
    for (int i = 0; i < m; i++) {
        to[2 * i] = ev[i];
        nx[2 * i] = head[eu[i]];
        head[eu[i]] = 2 * i;
        to[2 * i + 1] = eu[i];
        nx[2 * i + 1] = head[ev[i]];
        head[ev[i]] = 2 * i + 1;
    }
    for (int i = 0; i <= n; i++) cur[i] = head[i];
    for (int i = 0; i < k; i++) cnt[marked[i]] = 1;
    int count = 0, top = 0, timer = 1, root = marked[0];
    tin[root] = low[root] = 1;
    via_[root] = -1;
    st[top++] = root;
    while (top > 0) {
        int v = st[top - 1];
        if (cur[v] >= 0) {
            int slot = cur[v];
            cur[v] = nx[slot];
            int w = to[slot];
            if (slot / 2 == via_[v]) continue;
            if (tin[w]) {
                if (tin[w] < low[v]) low[v] = tin[w];
            } else {
                tin[w] = low[w] = ++timer;
                via_[w] = slot / 2;
                par[w] = v;
                st[top++] = w;
            }
            continue;
        }
        top--;
        int p = par[v];
        if (p) {
            cnt[p] += cnt[v];
            if (low[v] < low[p]) low[p] = low[v];
            if (low[v] <= tin[p]) {
                group_[find_group(v)] = find_group(p);
            } else if (cnt[v]) {
                np_[count] = p;
                nv_[count++] = v;
            }
        }
    }
    for (int i = 0; i < count; i++) {
        degree[find_group(np_[i])]++;
        degree[find_group(nv_[i])]++;
    }
    int ends = 0;
    for (int i = 1; i <= n; i++) ends += degree[i] == 1;
    return (ends + 1) / 2;
}

int main(void) {
    static int marked[30005], eu[50005], ev[50005];
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < k; i++) scanf("%d", &marked[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &eu[i], &ev[i]);
    printf("%d\n", new_causeways(n, k, marked, m, eu, ev));
    return 0;
}
