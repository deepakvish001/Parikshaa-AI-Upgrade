#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long* mass_of;
static long long* spent_of;
static const int* len_of;

static int by_ratio(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    long long left = (spent_of[x] + 2 * len_of[x]) * mass_of[y];
    long long right = (spent_of[y] + 2 * len_of[y]) * mass_of[x];
    return left < right ? -1 : left > right;
}
/* Junctions are 1..n; index 0 of every array is unused, parent[1] and len[1] are 0. */
long long least_total(int n, const int* weight, const int* check, const int* parent, const int* len) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* used = (int*)calloc(n + 1, sizeof(int));
    int* kids = (int*)malloc((n + 1) * sizeof(int));
    for (int v = 2; v <= n; v++) start[parent[v] + 1]++;
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    mass_of = (long long*)calloc(n + 1, sizeof(long long));
    spent_of = (long long*)calloc(n + 1, sizeof(long long));
    len_of = len;
    long long* cost = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = n; v >= 1; v--) {
        long long now = check[v], total = (long long)weight[v] * check[v], heavy = weight[v];
        int* list = kids + start[v];
        qsort(list, used[v], sizeof(int), by_ratio);
        for (int i = 0; i < used[v]; i++) {
            int c = list[i];
            total += mass_of[c] * (now + len[c]) + cost[c];
            now += 2 * len[c] + spent_of[c];
            heavy += mass_of[c];
        }
        mass_of[v] = heavy;
        spent_of[v] = now;
        cost[v] = total;
        if (v > 1) {
            int u = parent[v];
            kids[start[u] + used[u]++] = v;
        }
    }
    long long answer = cost[1];
    free(start);
    free(used);
    free(kids);
    free(mass_of);
    free(spent_of);
    free(cost);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* weight = (int*)calloc(n + 1, sizeof(int));
    int* check = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* len = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &weight[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &check[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &len[i]);
    printf("%lld\n", least_total(n, weight, check, parent, len));
    return 0;
}
