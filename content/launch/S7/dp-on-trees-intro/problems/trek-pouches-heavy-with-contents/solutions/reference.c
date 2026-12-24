#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i] is the bag around bag i (i >= 2); weight[i] for i = 1..n. */
int heavy_bags(int n, int limit, const int* parent, const int* weight) {
    int* total = (int*)malloc((n + 1) * sizeof(int));
    int heavy = 0;
    for (int bag = 1; bag <= n; bag++) total[bag] = weight[bag];
    for (int bag = n; bag >= 2; bag--) total[parent[bag]] += total[bag];
    for (int bag = 1; bag <= n; bag++)
        if (total[bag] > limit) heavy++;
    free(total);
    return heavy;
}

int main(void) {
    int n, limit;
    if (scanf("%d %d", &n, &limit) != 2) return 0;
    int* weight = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &weight[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    printf("%d\n", heavy_bags(n, limit, parent, weight));
    free(weight);
    free(parent);
    return 0;
}
