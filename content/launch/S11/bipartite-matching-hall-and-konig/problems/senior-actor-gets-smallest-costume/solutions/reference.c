#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char fit[1001][1001];
static int mine[1001], owner[1001], fits[1001][1001], fit_n[1001], fans[1001][1001], fan_n[1001];
static char locked[1001], seen[1001];

int place(int x) {
    for (int a = 0; a < fit_n[x]; a++) {
        int c = fits[x][a];
        if (locked[c] || seen[c]) continue;
        seen[c] = 1;
        if (!owner[c] || place(owner[c])) {
            owner[c] = x;
            mine[x] = c;
            return 1;
        }
    }
    return 0;
}

/* Pair t is (x[t], c[t]). Write the costume of actor i into out[i - 1]. */
void cast_by_seniority(int n, int m, int k, const int* x, const int* c, int* out) {
    for (int t = 0; t < k; t++) fit[x[t]][c[t]] = 1;
    for (int i = 1; i <= n; i++)
        for (int d = 1; d <= m; d++)
            if (fit[i][d]) {
                fits[i][fit_n[i]++] = d;
                fans[d][fan_n[d]++] = i;
            }
    for (int i = 1; i <= n; i++) {
        memset(seen, 0, sizeof seen);
        place(i);
    }
    for (int i = 1; i <= n; i++) {
        static char movable[1001];
        static int todo[2002];
        int old = mine[i], idle = 0, size = 0;
        memset(movable, 0, sizeof movable);
        if (old) {
            for (int d = 1; d <= m; d++)
                if (!owner[d]) todo[size++] = d;
            todo[size++] = old;
            for (int h = 0; h < size; h++) {
                int d = todo[h];
                for (int a = 0; a < fan_n[d]; a++) {
                    int j = fans[d][a];
                    if (j <= i || movable[j] || mine[j] == d) continue;
                    movable[j] = 1;
                    if (mine[j]) todo[size++] = mine[j];
                    else idle = 1;
                }
            }
        }
        for (int a = 0; a < fit_n[i]; a++) {
            int d = fits[i][a];
            if (locked[d]) continue;
            if (old && d >= old) break;
            int j = owner[d];
            if (!old || !j || idle || movable[j]) {
                if (old) owner[old] = 0;
                if (j) mine[j] = 0;
                owner[d] = i;
                mine[i] = d;
                locked[d] = 1;
                if (old && j) {
                    memset(seen, 0, sizeof seen);
                    for (int f = i + 1; f <= n; f++)
                        if (!mine[f] && place(f)) break;
                }
                break;
            }
        }
        if (mine[i]) locked[mine[i]] = 1;
    }
    for (int i = 1; i <= n; i++) out[i - 1] = mine[i];
}

int main(void) {
    static int x[5000], c[5000], out[1000];
    int n, m, k, dressed = 0;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int t = 0; t < k; t++)
        if (scanf("%d %d", &x[t], &c[t]) != 2) return 0;
    cast_by_seniority(n, m, k, x, c, out);
    for (int i = 0; i < n; i++) dressed += out[i] != 0;
    printf("%d\n", dressed);
    for (int i = 0; i < n; i++) printf("%d%c", out[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
