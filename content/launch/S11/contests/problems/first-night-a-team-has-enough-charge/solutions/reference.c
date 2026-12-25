#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Events are kind[t], a[t], b[t]. Team j has stations list[begin[j]] .. list[begin[j + 1] - 1].
   Write the first event number for each team, or -1, into answer. */
void ready_times(int n, int m, int k, const int* kind, const int* a, const int* b, const long long* need, const int* begin, const int* list, int* answer) {
    static int low[20005], high[20005], head[20005], next[20005], parent[20005], count[20005];
    static long long add[20005];
    for (int j = 0; j < k; j++) low[j] = 1, high[j] = m + 1;
    while (1) {
        for (int t = 0; t <= m; t++) head[t] = -1;
        int open_left = 0;
        for (int j = 0; j < k; j++)
            if (low[j] < high[j]) {
                int mid = (low[j] + high[j]) / 2;
                next[j] = head[mid];
                head[mid] = j;
                open_left = 1;
            }
        if (!open_left) break;
        for (int i = 0; i <= n; i++) parent[i] = i, count[i] = 1, add[i] = 0;
        for (int t = 1; t <= m; t++) {
            int x = a[t - 1], y = b[t - 1];
            while (parent[x] != x) x = parent[x];
            if (kind[t - 1] == 2) {
                add[x] += y;
            } else {
                while (parent[y] != y) y = parent[y];
                if (x != y) {
                    if (count[x] < count[y]) {
                        int swap = x;
                        x = y;
                        y = swap;
                    }
                    parent[y] = x;
                    add[y] -= add[x];
                    count[x] += count[y];
                }
            }
            for (int j = head[t]; j >= 0; j = next[j]) {
                long long total = 0;
                for (int i = begin[j]; i < begin[j + 1]; i++) {
                    int s = list[i];
                    while (parent[s] != s) {
                        total += add[s];
                        s = parent[s];
                    }
                    total += add[s];
                }
                if (total >= need[j]) high[j] = t;
                else low[j] = t + 1;
            }
        }
    }
    for (int j = 0; j < k; j++) answer[j] = low[j] > m ? -1 : low[j];
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    static int kind[20005], a[20005], b[20005], begin[20005], list[20005], answer[20005];
    static long long need[20005];
    for (int t = 0; t < m; t++) scanf("%d %d %d", &kind[t], &a[t], &b[t]);
    for (int j = 0; j < k; j++) {
        int c;
        scanf("%lld %d", &need[j], &c);
        begin[j + 1] = begin[j] + c;
        for (int i = begin[j]; i < begin[j + 1]; i++) scanf("%d", &list[i]);
    }
    ready_times(n, m, k, kind, a, b, need, begin, list, answer);
    for (int j = 0; j < k; j++) printf("%d ", answer[j]);
    printf("\n");
    return 0;
}
