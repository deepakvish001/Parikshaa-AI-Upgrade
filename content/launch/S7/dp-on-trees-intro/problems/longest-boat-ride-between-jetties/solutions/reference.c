#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i], length[i] for i = 2..n; jetty[i] for i = 1..n. */
long long longest_ride(int n, const int* parent, const int* length, const int* jetty) {
    long long* down = (long long*)malloc((n + 1) * sizeof(long long));
    for (int v = 1; v <= n; v++) down[v] = jetty[v] == 1 ? 0 : -1;
    long long best = 0;
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        long long reach = down[v] >= 0 ? down[v] + length[v] : -1;
        if (reach >= 0 && down[p] >= 0 && reach + down[p] > best) best = reach + down[p];
        if (reach > down[p]) down[p] = reach;
    }
    free(down);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* jetty = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* length = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &jetty[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &length[i]);
    printf("%lld\n", longest_ride(n, parent, length, jetty));
    free(jetty);
    free(parent);
    free(length);
    return 0;
}
