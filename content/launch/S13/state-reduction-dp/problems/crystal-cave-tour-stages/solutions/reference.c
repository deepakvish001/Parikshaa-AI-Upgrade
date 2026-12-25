#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* crystal[1..n], sale[1..n]; index 0 is not used */
long long best_tour(int n, const int* crystal, const int* sale) {
    int* cells = (int*)malloc((size_t)5 * 13 * n * sizeof(int));
    int *number = cells, *end = cells + 13 * n, *low = cells + 26 * n, *high = cells + 39 * n, *order = cells + 52 * n;
    int* from = (int*)calloc(4098, sizeof(int));
    int total = 0, chain = 0, value[14], cut[14];
    for (int i = 1; i <= n; i++) {
        int kept = 0, last = crystal[i], last_cut = i - 1;
        for (int j = 0; j <= chain; j++) {
            int wider = j < chain ? (value[j] | crystal[i]) : -1;
            if (wider == last) continue;
            int next = j < chain ? cut[j] : -1;
            number[total] = last;
            end[total] = i;
            low[total] = next + 1;
            high[total++] = last_cut;
            from[last + 2]++;
            value[kept] = last;
            cut[kept++] = last_cut;
            last = wider;
            last_cut = next;
        }
        chain = kept;
    }
    /* counting sort by number; it keeps the order of the metres */
    for (int v = 1; v < 4098; v++) from[v] += from[v - 1];
    for (int s = 0; s < total; s++) order[from[number[s] + 1]++] = s;
    long long* best = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 1; i <= n; i++) best[i] = -1;
    best[0] = 0;
    int block = -1, at = 0;
    long long most = -1;
    for (int x = 0; x < total; x++) {
        int s = order[x], i = end[s];
        if (x == 0 || number[s] != number[order[x - 1]] || low[s] != block) {
            block = at = low[s];
            most = -1;
        }
        for (; at <= high[s]; at++)
            if (best[at] > most) most = best[at];
        if (most >= 0 && most + sale[i] > best[i]) best[i] = most + sale[i];
    }
    long long answer = best[n];
    free(cells);
    free(from);
    free(best);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* crystal = (int*)calloc(n + 1, sizeof(int));
    int* sale = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &crystal[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &sale[i]);
    printf("%lld\n", best_tour(n, crystal, sale));
    free(crystal);
    free(sale);
    return 0;
}
