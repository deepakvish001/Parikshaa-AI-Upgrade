#include <stdio.h>
#include <stdlib.h>

/* Announcement i happens at t[i] = g[0] + ... + g[i]. For each i, the loudest j <= i with
   t[i] - t[j] <= w. Deque of indices whose loudness falls from front to back. */
void loudest_recent(const int *g, const int *v, int n, long long w, int *res) {
    long long *t = malloc(sizeof(long long) * n);
    int *dq = malloc(sizeof(int) * n); /* int[] deque: dq[head .. tail - 1] */
    long long now = 0;
    for (int i = 0; i < n; i++) {
        now += g[i];
        t[i] = now;
    }
    int head = 0, tail = 0;
    for (int i = 0; i < n; i++) {
        while (tail > head && v[dq[tail - 1]] <= v[i]) tail--; /* older and not louder: useless */
        dq[tail++] = i;
        while (t[i] - t[dq[head]] > w) head++; /* more than w seconds ago; may remove many at once */
        res[i] = v[dq[head]];
    }
    free(t);
    free(dq);
}

int main(void) {
    int n;
    long long w;
    if (scanf("%d %lld", &n, &w) != 2) return 0;
    int *g = malloc(sizeof(int) * n), *v = malloc(sizeof(int) * n), *res = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &g[i]);
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    loudest_recent(g, v, n, w, res);
    char *buf = malloc((size_t)n * 5 + 16);
    int len = 0;
    for (int i = 0; i < n; i++) len += sprintf(buf + len, "%d\n", res[i]);
    fwrite(buf, 1, len, stdout);
    free(g);
    free(v);
    free(res);
    free(buf);
    return 0;
}
