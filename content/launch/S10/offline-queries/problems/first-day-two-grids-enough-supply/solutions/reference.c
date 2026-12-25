#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int findRoot(int* group, int x) {
    while (group[x] != x) {
        group[x] = group[group[x]];
        x = group[x];
    }
    return x;
}

/* supply[i] belongs to substation i + 1. Line of day d joins us[d - 1] and vs[d - 1]. Write the days in answer. */
void first_days(int n, const int* supply, int m, const int* us, const int* vs, int q, const int* asks_a, const int* asks_b, const long long* needs, int* answer) {
    int* low = calloc(q, sizeof(int));
    int* high = malloc(q * sizeof(int));
    int* group = malloc((n + 1) * sizeof(int));
    int* head = malloc((m + 1) * sizeof(int));
    int* link = malloc(q * sizeof(int));
    long long* total = malloc((n + 1) * sizeof(long long));
    for (int j = 0; j < q; j++) high[j] = m + 1;
    int open = 1;
    while (open) {
        for (int i = 0; i <= m; i++) head[i] = -1;
        for (int j = 0; j < q; j++) {
            if (low[j] < high[j]) {
                int mid = (low[j] + high[j]) / 2;
                link[j] = head[mid];
                head[mid] = j;
            }
        }
        for (int i = 0; i <= n; i++) group[i] = i;
        for (int i = 1; i <= n; i++) total[i] = supply[i - 1];
        for (int day = 0; day <= m; day++) {
            if (day) {
                int u = findRoot(group, us[day - 1]), v = findRoot(group, vs[day - 1]);
                if (u != v) {
                    group[u] = v;
                    total[v] += total[u];
                }
            }
            for (int j = head[day]; j >= 0; j = link[j]) {
                int x = findRoot(group, asks_a[j]), y = findRoot(group, asks_b[j]);
                long long have = total[x] + (x != y ? total[y] : 0);
                if (have >= needs[j]) high[j] = day;
                else low[j] = day + 1;
            }
        }
        open = 0;
        for (int j = 0; j < q; j++) open = open || low[j] < high[j];
    }
    for (int j = 0; j < q; j++) answer[j] = low[j] > m ? -1 : low[j];
    free(low); free(high); free(group); free(head); free(link); free(total);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* supply = malloc(n * sizeof(int));
    int* us = malloc(m * sizeof(int));
    int* vs = malloc(m * sizeof(int));
    int* asks_a = malloc(q * sizeof(int));
    int* asks_b = malloc(q * sizeof(int));
    long long* needs = malloc(q * sizeof(long long));
    int* answer = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &supply[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &us[i], &vs[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %lld", &asks_a[i], &asks_b[i], &needs[i]);
    first_days(n, supply, m, us, vs, q, asks_a, asks_b, needs, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
