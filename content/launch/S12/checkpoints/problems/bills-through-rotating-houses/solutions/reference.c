#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Bill i + 1 belongs to house[i]; rule j says u[j] before v[j]. Returns the days and writes the first house, or returns -1. */
int plan_sittings(int k, int n, const int* house, int m, const int* u, const int* v, int* first_house) {
    static int head[30005], next[60005], waiting[30005], order[30005], day[30005];
    for (int b = 0; b < n; b++) { head[b] = -1; waiting[b] = 0; }
    for (int e = 0; e < m; e++) {
        next[e] = head[u[e] - 1];
        head[u[e] - 1] = e;
        waiting[v[e] - 1]++;
    }
    int filled = 0;
    for (int b = 0; b < n; b++)
        if (waiting[b] == 0) order[filled++] = b;
    for (int i = 0; i < filled; i++)
        for (int e = head[order[i]]; e >= 0; e = next[e])
            if (--waiting[v[e] - 1] == 0) order[filled++] = v[e] - 1;
    if (filled < n) return -1;
    int best = 2000000000;
    for (int first = 1; first <= k; first++) {
        for (int b = 0; b < n; b++) day[b] = 0;
        int last = 0;
        for (int i = 0; i < n; i++) {
            int x = order[i];
            int ready = day[x];
            day[x] = ready + ((house[x] - first - ready) % k + k) % k;
            if (day[x] > last) last = day[x];
            for (int e = head[x]; e >= 0; e = next[e])
                if (day[x] > day[v[e] - 1]) day[v[e] - 1] = day[x];
        }
        if (last + 1 < best) {
            best = last + 1;
            *first_house = first;
        }
    }
    return best;
}

int main(void) {
    static int house[30005], u[60005], v[60005];
    int n, m, k, first = 0;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &house[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int days = plan_sittings(k, n, house, m, u, v, &first);
    if (days < 0) printf("-1\n");
    else printf("%d %d\n", days, first);
    return 0;
}
