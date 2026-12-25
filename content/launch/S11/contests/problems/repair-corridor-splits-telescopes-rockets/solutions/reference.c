#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* halls[i-1] is 'T', 'R' or '.'; corridor i joins a[i] and b[i]. Returns the damage and writes the count. */
long long worst_corridor(int n, int m, const char* halls, const int* a, const int* b, int* count_out) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* tel = (int*)calloc(n + 1, sizeof(int));
    int* roc = (int*)calloc(n + 1, sizeof(int));
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* came = (int*)calloc(n + 1, sizeof(int));
    int* path = (int*)calloc(n + 1, sizeof(int));
    long long T = 0, R = 0, best = 0;
    for (int i = 1; i <= n; i++) head[i] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int i = e / 2;
        int from = e % 2 == 0 ? a[i] : b[i];
        to[e] = e % 2 == 0 ? b[i] : a[i];
        next[e] = head[from];
        head[from] = e;
    }
    for (int i = 1; i <= n; i++) {
        tel[i] = halls[i - 1] == 'T';
        roc[i] = halls[i - 1] == 'R';
        T += tel[i];
        R += roc[i];
    }
    int clock_now = 1, hurt = 0, top = 1;
    tin[1] = low[1] = 1;
    came[1] = -1;
    path[0] = 1;
    while (top > 0) {
        int x = path[top - 1];
        int e = head[x];
        if (e >= 0) {
            head[x] = next[e];
            int y = to[e];
            if (e / 2 == came[x]) continue;
            if (tin[y]) {
                if (tin[y] < low[x]) low[x] = tin[y];
            } else {
                tin[y] = low[y] = ++clock_now;
                came[y] = e / 2;
                path[top++] = y;
            }
        } else {
            top--;
            if (top == 0) break;
            int p = path[top - 1];
            if (low[x] < low[p]) low[p] = low[x];
            tel[p] += tel[x];
            roc[p] += roc[x];
            long long damage = low[x] > tin[p] ? tel[x] * (R - roc[x]) + roc[x] * (T - tel[x]) : 0;
            if (damage > best) {
                best = damage;
                hurt = 1;
            } else if (damage == best && damage > 0) {
                hurt++;
            }
        }
    }
    free(head);
    free(next);
    free(to);
    free(tel);
    free(roc);
    free(tin);
    free(low);
    free(came);
    free(path);
    *count_out = best > 0 ? hurt : m;
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char* halls = (char*)malloc(n + 1);
    scanf("%s", halls);
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int how_many;
    long long damage = worst_corridor(n, m, halls, a, b, &how_many);
    printf("%lld %d\n", damage, how_many);
    free(halls);
    free(a);
    free(b);
    return 0;
}
