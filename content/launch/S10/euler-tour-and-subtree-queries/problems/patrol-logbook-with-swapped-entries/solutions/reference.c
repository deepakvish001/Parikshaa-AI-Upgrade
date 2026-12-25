#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int tin[50005], size[50005];
static int breaks(const int *parent, const int *log, int k) {
    int p = parent[log[k + 1]], a = log[k];
    return !(p != 0 && tin[p] <= tin[a] && tin[a] < tin[p] + size[p]);
}

// parent[v] for v = 2..n; swap s is (first[s], second[s]), 1-based. log is changed in place; write 1 or 0 into out.
void check_log(int n, const int *parent, int *log, int q, const int *first, const int *second, int *out) {
    static int head[50005], nxt[50005], order[50005], stack[50005];
    for (int v = 2; v <= n; v++) {
        nxt[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    int top = 0, len = 0;
    stack[top++] = 1;
    while (top > 0) {
        int v = stack[--top];
        tin[v] = len;
        order[len++] = v;
        size[v] = 1;
        for (int c = head[v]; c != 0; c = nxt[c]) stack[top++] = c;
    }
    for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    int bad = 0;
    for (int k = 0; k + 1 < n; k++) bad += breaks(parent, log, k);
    for (int s = 0; s < q; s++) {
        int a = first[s] - 1, b = second[s] - 1;
        int near[4] = {a - 1, a, b - 1, b};
        int use[4];
        for (int t = 0; t < 4; t++) {
            use[t] = near[t] >= 0 && near[t] < n - 1;
            for (int u = 0; u < t; u++)
                if (near[u] == near[t]) use[t] = 0;
        }
        for (int t = 0; t < 4; t++)
            if (use[t]) bad -= breaks(parent, log, near[t]);
        int keep = log[a];
        log[a] = log[b];
        log[b] = keep;
        for (int t = 0; t < 4; t++)
            if (use[t]) bad += breaks(parent, log, near[t]);
        out[s] = bad == 0;
    }
}

int main(void) {
    static int parent[50005], log[50005], first[50005], second[50005], out[50005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int v = 2; v <= n; v++) if (scanf("%d", &parent[v]) != 1) return 0;
    for (int k = 0; k < n; k++) if (scanf("%d", &log[k]) != 1) return 0;
    for (int k = 0; k < q; k++) if (scanf("%d %d", &first[k], &second[k]) != 2) return 0;
    check_log(n, parent, log, q, first, second, out);
    for (int k = 0; k < q; k++) puts(out[k] ? "YES" : "NO");
    return 0;
}
