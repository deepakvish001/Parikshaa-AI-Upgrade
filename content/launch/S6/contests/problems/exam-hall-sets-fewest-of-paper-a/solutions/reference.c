#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rule i is u[i], v[i], w[i]. paper[x] is 'A', 'B', or 0 when nothing is given. Returns the number or -1. */
int fewest_a(int n, int m, const int* u, const int* v, const int* w, const char* paper) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* bit = (int*)malloc((2 * m + 1) * sizeof(int));
    int* side = (int*)malloc((n + 1) * sizeof(int));
    int* group = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = side[i] = -1;
    int edges = 0;
    for (int i = 0; i < m; i++) {
        to[edges] = v[i];
        bit[edges] = w[i];
        nxt[edges] = head[u[i]];
        head[u[i]] = edges++;
        to[edges] = u[i];
        bit[edges] = w[i];
        nxt[edges] = head[v[i]];
        head[v[i]] = edges++;
    }
    int total = 0;
    for (int start = 1; start <= n && total >= 0; start++) {
        if (side[start] >= 0) continue;
        side[start] = 0;
        group[0] = start;
        int tail = 1, size[2] = {0, 0}, flip[2] = {0, 0}, bad = 0;
        for (int h = 0; h < tail; h++) {
            int a = group[h];
            size[side[a]]++;
            if (paper[a]) flip[side[a] ^ (paper[a] == 'A' ? 0 : 1)] = 1;
            for (int e = head[a]; e >= 0; e = nxt[e]) {
                int b = to[e];
                if (side[b] < 0) {
                    side[b] = side[a] ^ bit[e];
                    group[tail++] = b;
                } else if (side[b] != (side[a] ^ bit[e])) {
                    bad = 1;
                }
            }
        }
        if (bad || (flip[0] && flip[1])) total = -1;
        else total += flip[0] ? size[0] : flip[1] ? size[1] : size[0] < size[1] ? size[0] : size[1];
    }
    free(head);
    free(to);
    free(nxt);
    free(bit);
    free(side);
    free(group);
    return total;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    char* paper = (char*)calloc(n + 1, 1);
    for (int i = 0; i < k; i++) {
        int x;
        char s;
        scanf("%d %c", &x, &s);
        paper[x] = s;
    }
    printf("%d\n", fewest_a(n, m, u, v, w, paper));
    free(u);
    free(v);
    free(w);
    free(paper);
    return 0;
}
