#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Rule i is (type[i], u[i], v[i], d[i]). Fill t with the earliest minutes and return 1, or return 0 if impossible. */
int departure_times(int n, const long long* ready, const long long* last, int m, const int* type, const int* u, const int* v, const int* d, long long* t) {
    for (int i = 0; i < n; i++) t[i] = ready[i];
    for (int round = 0; round <= n; round++) {
        int changed = 0;
        for (int i = 0; i < m; i++) {
            int x = type[i] == 1 ? u[i] - 1 : v[i] - 1, y = type[i] == 1 ? v[i] - 1 : u[i] - 1;
            long long gap = type[i] == 1 ? d[i] : -d[i];
            if (t[x] + gap > t[y]) {
                t[y] = t[x] + gap;
                changed = 1;
                if (t[y] > last[y]) return 0;
            }
        }
        if (!changed) return 1;
    }
    return 0;
}

int main(void) {
    static long long ready[1000], last[1000], t[1000];
    static int type[2000], u[2000], v[2000], d[2000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &ready[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &last[i]);
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &type[i], &u[i], &v[i], &d[i]);
    if (!departure_times(n, ready, last, m, type, u, v, d, t)) printf("NO\n");
    else
        for (int i = 0; i < n; i++) printf("%lld%c", t[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
