#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i-1] and bay[i-1] belong to junction i. Taxiway i joins a[i] and b[i]. */
int earliest_minute(int n, const int* p, const int* bay, int m, const int* a, const int* b) {
    int* head = malloc(n * sizeof(int));
    int* next = malloc((2 * m + n) * sizeof(int));
    int* to = malloc((2 * m + n) * sizeof(int));
    int edges = 0;
    for (int u = 0; u < n; u++) head[u] = -1;
    for (int i = 0; i < 2 * m; i++) {
        int u = (i % 2 == 0 ? a[i / 2] : b[i / 2]) - 1;
        to[edges] = (i % 2 == 0 ? b[i / 2] : a[i / 2]) - 1;
        next[edges] = head[u];
        head[u] = edges++;
    }
    for (int u = 0; u < n; u++)
        if (bay[u]) {
            to[edges] = u;
            next[edges] = head[u];
            head[u] = edges++;
        }
    char* seen = calloc(60 * n, 1);
    int* front = malloc(n * sizeof(int));
    int* after = malloc(n * sizeof(int));
    seen[0] = 1;
    front[0] = 0;
    int size = 1;
    for (int minute = 0; size > 0; minute++) {
        int phase = (minute + 1) % 60, count = 0;
        for (int k = 0; k < size; k++) {
            for (int e = head[front[k]]; e >= 0; e = next[e]) {
                int v = to[e];
                if ((p[v] && phase % p[v] == p[v] - 1) || seen[phase * n + v]) continue;
                if (v == n - 1) return minute + 1;
                seen[phase * n + v] = 1;
                after[count++] = v;
            }
        }
        int* swap = front;
        front = after;
        after = swap;
        size = count;
    }
    return -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* p = malloc(n * sizeof(int));
    int* bay = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    for (int i = 0; i < n; i++) scanf("%d", &bay[i]);
    int* a = malloc((m + 1) * sizeof(int));
    int* b = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", earliest_minute(n, p, bay, m, a, b));
    return 0;
}
