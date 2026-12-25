#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* nxt[i] and star[i] belong to enclosure i, for i = 1..n. Returns the total stars. */
long long ride_stars(int n, int start, long long k, const int* nxt, const int* star) {
    int* when = malloc((size_t)(n + 1) * sizeof(int));
    long long* before = calloc((size_t)n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) when[i] = -1;
    int at = start, done = 0;
    while (at != 0 && when[at] < 0 && done < k) {
        when[at] = done;
        before[done + 1] = before[done] + star[at];
        done++;
        at = nxt[at];
    }
    long long total;
    if (at == 0 || done == k) {
        total = before[done];
    } else {
        int first = when[at], size = done - first;
        long long loops = (k - first) / size;
        int rest = (int)((k - first) % size);
        total = before[first] + loops * (before[done] - before[first]) + before[first + rest] - before[first];
    }
    free(when);
    free(before);
    return total;
}

int main(void) {
    int n, start;
    long long k;
    if (scanf("%d %d %lld", &n, &start, &k) != 3) return 0;
    int* nxt = calloc((size_t)n + 1, sizeof(int));
    int* star = calloc((size_t)n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &star[i]);
    printf("%lld\n", ride_stars(n, start, k, nxt, star));
    free(nxt);
    free(star);
    return 0;
}
