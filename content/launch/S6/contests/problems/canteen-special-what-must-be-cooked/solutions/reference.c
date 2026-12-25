#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* times[i - 1] is for item i, need i is a[i] needs b[i]. Returns the one cook minutes and writes the other. */
long long cook_time(int n, const int* times, int m, const int* a, const int* b, int k, const int* ready, int s, long long* many) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((m + 1) * sizeof(int));
    long long* finish = (long long*)malloc((n + 1) * sizeof(long long));
    int* todo = (int*)malloc((2 * (m + n) + 2) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        head[i] = -1;
        finish[i] = -1;
    }
    for (int i = 0; i < m; i++) {
        nxt[i] = head[a[i]];
        head[a[i]] = i;
    }
    for (int i = 0; i < k; i++) finish[ready[i]] = 0;
    long long total = 0;
    int top = 0;
    todo[top++] = s;
    while (top > 0) {
        int code = todo[--top];
        int v = code < 0 ? -code : code;
        if (finish[v] >= 0) continue;
        if (code < 0) {
            long long latest = 0;
            for (int e = head[v]; e >= 0; e = nxt[e])
                if (finish[b[e]] > latest) latest = finish[b[e]];
            total += times[v - 1];
            finish[v] = latest + times[v - 1];
        } else {
            todo[top++] = -v;
            for (int e = head[v]; e >= 0; e = nxt[e])
                if (finish[b[e]] < 0) todo[top++] = b[e];
        }
    }
    *many = finish[s];
    free(head);
    free(nxt);
    free(finish);
    free(todo);
    return total;
}

int main(void) {
    int n, m, k, s;
    if (scanf("%d %d %d %d", &n, &m, &k, &s) != 4) return 0;
    int* times = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &times[i]);
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int* ready = (int*)malloc((k + 1) * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &ready[i]);
    long long many;
    long long one = cook_time(n, times, m, a, b, k, ready, s, &many);
    printf("%lld %lld\n", one, many);
    free(times);
    free(a);
    free(b);
    free(ready);
    return 0;
}
