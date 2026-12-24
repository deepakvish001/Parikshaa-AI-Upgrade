#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* colours[i] is the colour of room i + 1; rule i is u[i] before v[i]. */
long long cheapest_shifts(int n, const char* colours, int m, const int* u, const int* v, long long a, long long b) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(m + 1, sizeof(int));
    int* need = (int*)calloc(n + 1, sizeof(int));
    int* waiting = (int*)malloc((n + 1) * sizeof(int));
    int* ready[2];
    ready[0] = (int*)malloc((n + 1) * sizeof(int));
    ready[1] = (int*)malloc((n + 1) * sizeof(int));
    long long price[2] = {a, b}, best = -1;
    for (int i = 0; i < m; i++) {
        link[i + 1] = head[u[i]];
        head[u[i]] = i + 1;
        need[v[i]]++;
    }
    for (int first = 0; first < 2; first++) {
        int top[2] = {0, 0};
        for (int i = 1; i <= n; i++) {
            int k = colours[i - 1] == 'R' ? 0 : 1;
            waiting[i] = need[i];
            if (waiting[i] == 0) ready[k][top[k]++] = i;
        }
        int colour = first, done = 0;
        long long cost = 0;
        while (done < n) {
            if (top[colour] > 0) cost += price[colour];
            while (top[colour] > 0) {
                int room = ready[colour][--top[colour]];
                done++;
                for (int e = head[room]; e; e = link[e]) {
                    int w = v[e - 1];
                    int k = colours[w - 1] == 'R' ? 0 : 1;
                    if (--waiting[w] == 0) ready[k][top[k]++] = w;
                }
            }
            colour = 1 - colour;
        }
        if (best < 0 || cost < best) best = cost;
    }
    free(head); free(link); free(need); free(waiting); free(ready[0]); free(ready[1]);
    return best;
}

int main(void) {
    int n, m;
    long long a, b;
    if (scanf("%d %d %lld %lld", &n, &m, &a, &b) != 4) return 0;
    char* colours = (char*)malloc(n + 1);
    scanf("%s", colours);
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%lld\n", cheapest_shifts(n, colours, m, u, v, a, b));
    return 0;
}
