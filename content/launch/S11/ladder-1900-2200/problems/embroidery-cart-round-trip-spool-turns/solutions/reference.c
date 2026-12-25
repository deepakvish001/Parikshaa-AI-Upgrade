#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* lane i goes from u[i] to v[i] and turns the spool by t[i]. Returns the number of risky stalls. */
int count_stalls(int n, int m, long long k, const int* u, const int* v, const long long* t) {
    int *out = malloc((n + 1) * sizeof(int)), *back = malloc((n + 1) * sizeof(int));
    int *next_out = malloc((m + 1) * sizeof(int)), *next_back = malloc((m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) out[i] = back[i] = -1;
    for (int i = 0; i < m; i++) {
        next_out[i] = out[u[i]];
        out[u[i]] = i;
        next_back[i] = back[v[i]];
        back[v[i]] = i;
    }
    int *order = malloc((n + 1) * sizeof(int)), *stk = malloc((n + 1) * sizeof(int)), *at = malloc((n + 1) * sizeof(int));
    int *comp = calloc(n + 1, sizeof(int)), *size = calloc(n + 1, sizeof(int));
    char *seen = calloc(n + 1, 1), *bad = calloc(n + 1, 1);
    long long* mark = calloc(n + 1, sizeof(long long));
    memcpy(at, out, (n + 1) * sizeof(int));
    int top = 0, done = 0;
    for (int s = 1; s <= n; s++) {
        if (seen[s]) continue;
        seen[s] = 1;
        stk[top++] = s;
        while (top > 0) {
            int x = stk[top - 1];
            if (at[x] >= 0) {
                int y = v[at[x]];
                at[x] = next_out[at[x]];
                if (!seen[y]) { seen[y] = 1; stk[top++] = y; }
            } else {
                top--;
                order[done++] = x;
            }
        }
    }
    int groups = 0;
    for (int j = n - 1; j >= 0; j--) {
        int s = order[j];
        if (comp[s]) continue;
        comp[s] = ++groups;
        stk[top++] = s;
        while (top > 0) {
            int x = stk[--top];
            size[groups]++;
            for (int e = back[x]; e >= 0; e = next_back[e]) {
                int y = u[e];
                if (!comp[y]) {
                    comp[y] = groups;
                    mark[y] = (mark[x] - t[e] + k) % k;
                    stk[top++] = y;
                }
            }
        }
    }
    for (int i = 0; i < m; i++)
        if (comp[u[i]] == comp[v[i]] && (mark[u[i]] + t[i]) % k != mark[v[i]]) bad[comp[u[i]]] = 1;
    int total = 0;
    for (int g = 1; g <= groups; g++)
        if (bad[g]) total += size[g];
    free(out); free(back); free(next_out); free(next_back); free(order); free(stk); free(at);
    free(comp); free(size); free(seen); free(bad); free(mark);
    return total;
}

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    int *u = malloc((m + 1) * sizeof(int)), *v = malloc((m + 1) * sizeof(int));
    long long* t = malloc((m + 1) * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%d %d %lld", &u[i], &v[i], &t[i]);
    printf("%d\n", count_stalls(n, m, k, u, v, t));
    free(u); free(v); free(t);
    return 0;
}
