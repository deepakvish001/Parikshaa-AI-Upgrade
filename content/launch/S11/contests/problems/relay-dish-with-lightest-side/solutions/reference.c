#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* w[1..n] is the data, dish[s - 1] is '1' for a large dish, link i joins a[i] and b[i].
   Returns s and writes its strain. */
int best_station(int n, const long long* w, const char* dish, const int* a, const int* b, long long* strain) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    long long* below = (long long*)malloc((n + 1) * sizeof(long long));
    long long* heavy = (long long*)calloc(n + 1, sizeof(long long));
    int m = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < n - 1; i++) {
        to[m] = b[i]; nxt[m] = head[a[i]]; head[a[i]] = m++;
        to[m] = a[i]; nxt[m] = head[b[i]]; head[b[i]] = m++;
    }
    order[0] = 1;
    int size = 1;
    for (int h = 0; h < n; h++) {
        int x = order[h];
        for (int i = head[x]; i >= 0; i = nxt[i])
            if (to[i] != parent[x]) {
                parent[to[i]] = x;
                order[size++] = to[i];
            }
    }
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        total += w[i];
        below[i] = w[i];
    }
    for (int i = n - 1; i > 0; i--) {
        int x = order[i], p = parent[x];
        below[p] += below[x];
        if (below[x] > heavy[p]) heavy[p] = below[x];
    }
    int best = 0;
    *strain = -1;
    for (int s = 1; s <= n; s++) {
        if (dish[s - 1] != '1') continue;
        long long here = total - below[s];
        if (heavy[s] > here) here = heavy[s];
        if (*strain < 0 || here < *strain) {
            best = s;
            *strain = here;
        }
    }
    free(head); free(nxt); free(to); free(parent); free(order); free(below); free(heavy);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* w = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld", &w[i]);
    char* dish = (char*)malloc(n + 1);
    scanf("%s", dish);
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &a[i], &b[i]);
    long long strain;
    int s = best_station(n, w, dish, a, b, &strain);
    printf("%d %lld\n", s, strain);
    return 0;
}
