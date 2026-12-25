#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int worst_smoke(int n, int m, int k, const int* people, const int* doors, const int* u, const int* v, long long* trapped) {
    int M = m + k;
    int* U = (int*)calloc(M + 1, sizeof(int));
    int* V = (int*)calloc(M + 1, sizeof(int));
    for (int i = 0; i < m; i++) { U[i] = u[i]; V[i] = v[i]; }
    for (int i = 0; i < k; i++) { U[m + i] = 0; V[m + i] = doors[i]; }
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(2 * M + 1, sizeof(int));
    int* to = (int*)calloc(2 * M + 1, sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < M; i++) {
        int a = U[i];
        int b = V[i];
        to[2 * i] = b; nxt[2 * i] = head[a]; head[a] = 2 * i;
        to[2 * i + 1] = a; nxt[2 * i + 1] = head[b]; head[b] = 2 * i + 1;
    }
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* par = (int*)calloc(n + 1, sizeof(int));
    int* pe = (int*)calloc(n + 1, sizeof(int));
    int* it = (int*)calloc(n + 1, sizeof(int));
    int* stk = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int seen = 1;
    int top = 1;
    order[0] = 0; stk[0] = 0; tin[0] = 1; low[0] = 1; pe[0] = -1; par[0] = 0; it[0] = head[0];
    while (top > 0) {
        int x = stk[top - 1];
        int e = it[x];
        if (e >= 0) {
            it[x] = nxt[e];
            int y = to[e];
            if (tin[y] == 0) {
                par[y] = x; pe[y] = e >> 1; it[y] = head[y];
                order[seen] = y; seen++;
                tin[y] = seen; low[y] = seen;
                stk[top] = y; top++;
            } else if ((e >> 1) != pe[x] && tin[y] < low[x]) low[x] = tin[y];
        } else {
            top--;
            if (top > 0 && low[x] < low[par[x]]) low[par[x]] = low[x];
        }
    }
    long long* sub = (long long*)calloc(n + 1, sizeof(long long));
    long long* cut = (long long*)calloc(n + 1, sizeof(long long));
    for (int j = seen - 1; j > 0; j--) {
        int x = order[j];
        int p = par[x];
        sub[x] += people[x];
        sub[p] += sub[x];
        if (p != 0 && low[x] >= tin[p]) cut[p] += sub[x];
    }
    int best = 1;
    for (int i = 2; i <= n; i++)
        if (cut[i] > cut[best]) best = i;
    *trapped = cut[best];
    return best;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* people = (int*)calloc(n + 1, sizeof(int));
    int* doors = (int*)calloc(k + 1, sizeof(int));
    int* u = (int*)calloc(m + 1, sizeof(int));
    int* v = (int*)calloc(m + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &people[i]);
    for (int i = 0; i < k; i++) scanf("%d", &doors[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    long long trapped;
    int room = worst_smoke(n, m, k, people, doors, u, v, &trapped);
    printf("%d %lld\n", room, trapped);
    return 0;
}
