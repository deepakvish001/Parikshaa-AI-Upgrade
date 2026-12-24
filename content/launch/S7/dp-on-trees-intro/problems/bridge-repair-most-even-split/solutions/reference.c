#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i] for i = 2..n, people[i] for i = 1..n. Returns the bridge and writes its gap. */
int even_bridge(int n, const int* parent, const int* people, long long* best_gap) {
    long long* total = (long long*)malloc((n + 1) * sizeof(long long));
    for (int v = 1; v <= n; v++) total[v] = people[v];
    for (int v = n; v >= 2; v--) total[parent[v]] += total[v];
    int best = 0;
    long long gap = -1;
    for (int v = 2; v <= n; v++) {
        long long d = llabs(total[1] - 2 * total[v]);
        if (gap < 0 || d < gap) {
            gap = d;
            best = v;
        }
    }
    free(total);
    *best_gap = gap;
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* people = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &people[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    long long gap;
    int bridge = even_bridge(n, parent, people, &gap);
    printf("%d %lld\n", bridge, gap);
    free(people);
    free(parent);
    return 0;
}
