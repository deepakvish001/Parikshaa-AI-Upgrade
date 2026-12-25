#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void *a, const void *b) { long long x = *(const long long *)a, y = *(const long long *)b; return (x > y) - (x < y); }
static int below(const long long *s, int n, long long value) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (s[mid] < value) low = mid + 1;
        else high = mid;
    }
    return low;
}

// parent[v], len[v] for v = 2..n and reach[v] for v = 1..n. Write the count of village v into out[v].
void bells_heard(int n, const int *parent, const int *len, const long long *reach, int *out) {
    static int head[30005], nxt[30005], order[30005], tree[30005], slot[30005], stack[60010];
    static long long dist[30005], far[30005];
    for (int v = 2; v <= n; v++) {
        nxt[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    order[0] = 1;
    for (int i = 0, size = 1; i < size; i++) {
        for (int c = head[order[i]]; c != 0; c = nxt[c]) {
            dist[c] = dist[order[i]] + len[c];
            order[size++] = c;
        }
    }
    for (int v = 1; v <= n; v++) far[v - 1] = dist[v];
    qsort(far, n, sizeof(long long), by_value);
    int active = 0, top = 0;
    stack[top++] = 1;
    while (top > 0) {
        int v = stack[--top];
        if (v < 0) {
            active--;
            for (int i = slot[-v]; i <= n; i += i & -i) tree[i]--;
            continue;
        }
        if (reach[v] >= 0) {
            slot[v] = below(far, n, dist[v] + reach[v] + 1);
            active++;
            for (int i = slot[v]; i <= n; i += i & -i) tree[i]++;
            stack[top++] = -v;
        }
        int short_ones = 0;
        for (int i = below(far, n, dist[v]); i > 0; i &= i - 1) short_ones += tree[i];
        out[v] = active - short_ones;
        for (int c = head[v]; c != 0; c = nxt[c]) stack[top++] = c;
    }
}

int main(void) {
    static int parent[30005], len[30005], out[30005];
    static long long reach[30005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int v = 2; v <= n; v++) if (scanf("%d", &parent[v]) != 1) return 0;
    for (int v = 2; v <= n; v++) if (scanf("%d", &len[v]) != 1) return 0;
    for (int v = 1; v <= n; v++) if (scanf("%lld", &reach[v]) != 1) return 0;
    bells_heard(n, parent, len, reach, out);
    for (int v = 1; v <= n; v++) printf("%d ", out[v]);
    printf("\n");
    return 0;
}
