#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* lane i joins a[i] and b[i]. Write n letters from L, R, B into result and end it with a zero byte. */
void shoulders(int n, int m, const int* a, const int* b, char* result) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    memset(head, -1, (n + 1) * sizeof(int));
    for (int i = 0; i < 2 * m; i++) {
        int u = i < m ? a[i] : b[i - m];
        to[i] = i < m ? b[i] : a[i - m];
        next[i] = head[u];
        head[u] = i;
    }
    int* num = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* odd = (int*)calloc(n + 1, sizeof(int));
    int* par = (int*)calloc(n + 1, sizeof(int));
    int* st = (int*)calloc(n + 1, sizeof(int));
    int* ex = (int*)calloc(m + 1, sizeof(int));
    int* ey = (int*)calloc(m + 1, sizeof(int));
    int* inside = (int*)calloc(n + 1, sizeof(int));
    int* from = (int*)calloc(n + 1, sizeof(int));
    int* tops = (int*)calloc(n + 1, sizeof(int));
    int* bad = (int*)calloc(n + 1, sizeof(int));
    int size = 1, edges = 0, blocks = 0, filled = 0, clk = 1;
    st[0] = 1;
    num[1] = low[1] = 1;
    while (size > 0) {
        int u = st[size - 1];
        if (head[u] >= 0) {
            int v = to[head[u]];
            head[u] = next[head[u]];
            if (!num[v]) {
                num[v] = low[v] = ++clk;
                par[v] = u;
                odd[v] = odd[u] ^ 1;
                ex[edges] = u;
                ey[edges++] = v;
                st[size++] = v;
            } else if (v != par[u] && num[v] < num[u]) {
                ex[edges] = u;
                ey[edges++] = v;
                if (num[v] < low[u]) low[u] = num[v];
            }
            continue;
        }
        size--;
        int p = par[u];
        if (!p) continue;
        if (low[u] < low[p]) low[p] = low[u];
        if (low[u] >= num[p]) {
            tops[blocks] = p;
            while (1) {
                int x = ex[--edges], y = ey[edges];
                if (odd[x] == odd[y]) bad[blocks] = 1;
                if (par[y] == x) inside[filled++] = y;
                if (x == p && y == u) break;
            }
            from[++blocks] = filled;
        }
    }
    int* open = (int*)calloc(n + 1, sizeof(int));
    for (int i = blocks - 1; i >= 0; i--)
        for (int j = from[i]; j < from[i + 1]; j++) open[inside[j]] = open[tops[i]] || bad[i];
    for (int x = 1; x <= n; x++) result[x - 1] = open[x] ? 'B' : (odd[x] ? 'R' : 'L');
    result[n] = 0;
    free(head); free(next); free(to); free(num); free(low); free(odd); free(par); free(st);
    free(ex); free(ey); free(inside); free(from); free(tops); free(bad); free(open);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)calloc(m + 1, sizeof(int));
    int* b = (int*)calloc(m + 1, sizeof(int));
    char* result = (char*)calloc(n + 1, 1);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    shoulders(n, m, a, b, result);
    puts(result);
    free(a); free(b); free(result);
    return 0;
}
