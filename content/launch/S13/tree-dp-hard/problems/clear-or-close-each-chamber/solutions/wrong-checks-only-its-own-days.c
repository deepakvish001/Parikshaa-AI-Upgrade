#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* up[i] for i = 2..n, days[i] and coal[i] for i = 1..n. Write the answers to yes[1..n] and no[1..n]. */
void with_and_without(int n, int limit, const int* up, const int* days, const int* coal, int* yes, int* no) {
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* place = (int*)calloc(n + 1, sizeof(int));
    int* room = (int*)calloc(n + 1, sizeof(int));
    int* at = (int*)calloc(n + 1, sizeof(int));
    for (int v = 1; v <= n; v++) size[v] = 1;
    for (int v = n; v > 1; v--) size[up[v]] += size[v];
    for (int v = 1; v <= n; v++) {
        if (v > 1) {
            place[v] = room[up[v]];
            room[up[v]] += size[v];
        }
        room[v] = place[v] + 1;
        at[place[v]] = v;
    }
    const int never = -1000000000;
    size_t w = (size_t)limit + 1;
    /* row x of head: the most coal on ways from place 0 to place x in at most d days. tail: from x to the end. */
    int* head = (int*)malloc((n + 1) * w * sizeof(int));
    int* tail = (int*)calloc((n + 1) * w, sizeof(int));
    for (size_t i = 0; i < (n + 1) * w; i++) head[i] = i < w ? 0 : never;
    for (int x = 0; x < n; x++) {
        int v = at[x], c = days[v], a = coal[v];
        int* from = head + x * w;
        int* near = from + w;
        int* to = head + (x + size[v]) * w;
        for (int d = c; d <= limit; d++) {
            if (from[d - c] + a > near[d]) near[d] = from[d - c] + a;
        }
        for (int d = 0; d <= limit; d++) {
            if (from[d] > to[d]) to[d] = from[d];
        }
    }
    for (int x = n - 1; x >= 0; x--) {
        int v = at[x], c = days[v], a = coal[v];
        int* from = head + x * w;
        int* here = tail + x * w;
        int* near = here + w;
        int* far = tail + (x + size[v]) * w;
        yes[v] = c > limit ? -1 : 0;
        no[v] = never;
        for (int d = 0; d <= limit; d++) {
            if (from[d] + far[limit - d] > no[v]) no[v] = from[d] + far[limit - d];
        }
        for (int d = 0; d + c <= limit; d++) {
            int here_total = from[d] + a + near[limit - c - d];
            if (here_total > yes[v]) yes[v] = here_total;
        }
        for (int d = 0; d <= limit; d++) {
            here[d] = far[d];
            if (d >= c && near[d - c] + a > here[d]) here[d] = near[d - c] + a;
        }
    }
    for (int v = 2; v <= n; v++) {
        if (no[up[v]] > no[v]) no[v] = no[up[v]];
    }
    free(size);
    free(place);
    free(room);
    free(at);
    free(head);
    free(tail);
}

int main(void) {
    int n, limit;
    if (scanf("%d %d", &n, &limit) != 2) return 0;
    int* days = (int*)calloc(n + 1, sizeof(int));
    int* coal = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* yes = (int*)calloc(n + 1, sizeof(int));
    int* no = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &days[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &coal[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    with_and_without(n, limit, up, days, coal, yes, no);
    for (int i = 1; i <= n; i++) printf("%d %d\n", yes[i], no[i]);
    free(days);
    free(coal);
    free(up);
    free(yes);
    free(no);
    return 0;
}
