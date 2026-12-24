#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long most_coins(int n, const int* coin, int f, const int* finish, int m, const int (*links)[2]) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(m + 1, sizeof(int));
    int* to = (int*)calloc(m + 1, sizeof(int));
    for (int i = 0; i < m; i++) {
        to[i + 1] = links[i][1];
        next[i + 1] = head[links[i][0]];
        head[links[i][0]] = i + 1;
    }
    char* stop = (char*)calloc(n + 1, 1);
    for (int i = 0; i < f; i++) stop[finish[i]] = 1;
    int* index = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* group = (int*)calloc(n + 1, sizeof(int));
    int* stk = (int*)calloc(n + 1, sizeof(int));
    int* work = (int*)calloc(n + 1, sizeof(int));
    int* at = (int*)calloc(n + 1, sizeof(int));
    int* members = (int*)calloc(n, sizeof(int));
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) at[i] = head[i];
    int top = 0, depth = 0, clock = 1, groups = 0;
    stk[top++] = 1;
    work[depth++] = 1;
    index[1] = low[1] = 1;
    while (depth > 0) {
        int x = work[depth - 1];
        if (at[x]) {
            int y = to[at[x]];
            at[x] = next[at[x]];
            if (!index[y]) {
                index[y] = low[y] = ++clock;
                stk[top++] = y;
                work[depth++] = y;
            } else if (!group[y] && index[y] < low[x]) {
                low[x] = index[y];
            }
            continue;
        }
        depth--;
        if (depth > 0 && low[x] < low[work[depth - 1]]) low[work[depth - 1]] = low[x];
        if (low[x] != index[x]) continue;
        int gid = ++groups, size = 0, y;
        do {
            y = stk[--top];
            group[y] = gid;
            members[size++] = y;
        } while (y != x);
        long long after = -1, own = 0;
        int ends = 0;
        for (int i = 0; i < size; i++) {
            int a = members[i];
            ends |= stop[a];
            own += coin[a - 1];
            for (int e = head[a]; e; e = next[e])
                if (group[to[e]] != gid && best[group[to[e]]] > after) after = best[group[to[e]]];
        }
        if (ends && after < 0) after = 0;
        best[gid] = after < 0 ? -1 : after + own;
    }
    return best[group[1]];
}

int main(void) {
    int n, m, f;
    if (scanf("%d %d %d", &n, &m, &f) != 3) return 0;
    int* coin = (int*)malloc(n * sizeof(int));
    int* finish = (int*)malloc(f * sizeof(int));
    int (*links)[2] = malloc((m + 1) * sizeof(*links));
    for (int i = 0; i < n; i++) scanf("%d", &coin[i]);
    for (int i = 0; i < f; i++) scanf("%d", &finish[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &links[i][0], &links[i][1]);
    printf("%lld\n", most_coins(n, coin, f, finish, m, (const int(*)[2])links));
    return 0;
}
