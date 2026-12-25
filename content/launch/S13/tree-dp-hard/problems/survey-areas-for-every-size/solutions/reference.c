#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* up[i] for i = 2..n. Write the answers to paid_teams[1..n] and mouth[1..n]. */
void survey_areas(int n, const int* up, int* paid_teams, int* mouth) {
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* big = (int*)calloc(n + 1, sizeof(int));
    int* child = (int*)calloc(n + 1, sizeof(int));
    int* beside = (int*)calloc(n + 1, sizeof(int));
    int* chain = (int*)calloc(n + 1, sizeof(int));
    int** off = (int**)calloc(n + 1, sizeof(int*));
    int** teams = (int**)calloc(n + 1, sizeof(int*));
    for (int v = 1; v <= n; v++) size[v] = 1;
    for (int v = n; v > 1; v--) {
        int p = up[v];
        size[p] += size[v];
        beside[v] = child[p];
        child[p] = v;
        if (size[v] > size[big[p]]) big[p] = v;
    }
    for (int top = n; top >= 1; top--) {
        if (top > 1 && big[up[top]] == top) continue;
        int length = 0;
        for (int v = top; v; v = big[v]) chain[length++] = v;
        int m = size[top], grown = 0;
        /* For K up to grown, the carried number is grown + low[K]. */
        /* due[t]: the first K to look at when grown reaches t, link[K]: the next one. */
        int* low = (int*)calloc(m + 1, sizeof(int));
        int* paid = (int*)calloc(m + 1, sizeof(int));
        int* due = (int*)calloc(m + 1, sizeof(int));
        int* link = (int*)calloc(m + 1, sizeof(int));
        for (int i = length - 1; i >= 0; i--) {
            int v = chain[i], old = grown;
            grown = size[v];
            for (int u = child[v]; u; u = beside[u]) {
                if (u == big[v]) continue;
                for (int k = 1; k <= size[u]; k++) {
                    low[k] += off[u][k];
                    paid[k] += teams[u][k];
                }
                free(off[u]);
                free(teams[u]);
            }
            for (int t = old + 1; t <= grown && v > 1; t++) {
                link[t] = due[t]; /* t itself closes now for the first time */
                for (int k = t, after; k; k = after) {
                    after = link[k];
                    int at = k == t ? 0 : k - low[k];
                    if (at <= grown) {
                        paid[k]++;
                        low[k] = -grown;
                        at = grown + k;
                    }
                    if (at <= m) {
                        link[k] = due[at];
                        due[at] = k;
                    }
                }
            }
        }
        free(due);
        free(link);
        off[top] = low;
        teams[top] = paid;
    }
    for (int k = 1; k <= n; k++) {
        paid_teams[k] = teams[1][k];
        mouth[k] = off[1][k] + n;
    }
    free(off[1]);
    free(teams[1]);
    free(size);
    free(big);
    free(child);
    free(beside);
    free(chain);
    free(off);
    free(teams);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* paid = (int*)calloc(n + 1, sizeof(int));
    int* mouth = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    survey_areas(n, up, paid, mouth);
    for (int k = 1; k <= n; k++) printf("%d %d\n", paid[k], mouth[k]);
    free(up);
    free(paid);
    free(mouth);
    return 0;
}
