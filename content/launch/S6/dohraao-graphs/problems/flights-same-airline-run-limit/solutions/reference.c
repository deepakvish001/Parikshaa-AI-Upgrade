#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[2001], nxt[5000], to[5000], airline[5000];
static char seen[2001 * 4 * 11];
static int q_city[2001 * 4 * 11], q_last[2001 * 4 * 11], q_run[2001 * 4 * 11], q_steps[2001 * 4 * 11];

int fewest_flights(int n, int k, int m, const int* fu, const int* fv, const int* fa) {
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[i] = fv[i];
        airline[i] = fa[i];
        nxt[i] = head[fu[i]];
        head[fu[i]] = i;
    }
    int size = 0;
    q_city[size] = 1;
    q_last[size] = 0;
    q_run[size] = 0;
    q_steps[size++] = 0;
    for (int h = 0; h < size; h++) {
        int city = q_city[h];
        if (city == n) return q_steps[h];
        for (int e = head[city]; e >= 0; e = nxt[e]) {
            int v = to[e], a = airline[e];
            int length = a == q_last[h] ? q_run[h] + 1 : 1;
            if (length > k) continue;
            int key = (v * 4 + a) * (k + 1) + length;
            if (seen[key]) continue;
            seen[key] = 1;
            q_city[size] = v;
            q_last[size] = a;
            q_run[size] = length;
            q_steps[size++] = q_steps[h] + 1;
        }
    }
    return -1;
}

int main(void) {
    static int fu[5000], fv[5000], fa[5000];
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &fu[i], &fv[i], &fa[i]);
    printf("%d\n", fewest_flights(n, k, m, fu, fv, fa));
    return 0;
}
