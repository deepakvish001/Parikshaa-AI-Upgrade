#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* value[i] and parent[i] belong to plot i (parent[1] is 0).
   Writes the plots that stay into kept, in increasing order, and returns how many there are. */
int worth_plots(int n, long long limit, const int* value, const int* parent, int* kept) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    char* leads = (char*)calloc(n + 1, 1);
    total[1] = value[1];
    for (int plot = 2; plot <= n; plot++) {
        total[plot] = total[parent[plot]] + value[plot];
        leads[parent[plot]] = 1;
    }
    for (int plot = 1; plot <= n; plot++) best[plot] = leads[plot] ? -1000000000000000000LL : total[plot];
    for (int plot = n; plot > 1; plot--)
        if (best[plot] > best[parent[plot]]) best[parent[plot]] = best[plot];
    int count = 0;
    for (int plot = 1; plot <= n; plot++)
        if (best[plot] >= limit) kept[count++] = plot;
    free(total);
    free(best);
    free(leads);
    return count;
}

int main(void) {
    int n;
    long long limit;
    if (scanf("%d %lld", &n, &limit) != 2) return 0;
    int* value = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* kept = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &value[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int count = worth_plots(n, limit, value, parent, kept);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf("%d%c", kept[i], i + 1 < count ? ' ' : '\n');
    free(value);
    free(parent);
    free(kept);
    return 0;
}
