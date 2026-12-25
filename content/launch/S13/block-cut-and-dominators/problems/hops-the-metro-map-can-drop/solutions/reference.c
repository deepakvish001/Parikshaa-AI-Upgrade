#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* groups the arrows by from[i]: start[v] .. start[v + 1] are the indexes of v in the result */
static int* grouped(int n, int count, const int* from, const int* to, int* start) {
    int* result = (int*)calloc(count + 1, sizeof(int));
    for (int i = 0; i < count; i++) start[from[i]]++;
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    for (int i = count - 1; i >= 0; i--) result[--start[from[i]]] = to[i];
    return result;
}

/* line i has the stations lines[at[i]] .. lines[at[i + 1] - 1], walkway i goes from u[i] to v[i]. Return the count. */
int spare_hops(int n, int k, int m, const int* lines, const int* at, const int* u, const int* v) {
    int count = 0;
    int* line = (int*)calloc(n + 1, sizeof(int));
    int* place = (int*)calloc(n + 1, sizeof(int));
    int* from = (int*)calloc(n + m + 1, sizeof(int));
    int* to = (int*)calloc(n + m + 1, sizeof(int));
    for (int i = 0; i < k; i++)
        for (int j = at[i]; j < at[i + 1]; j++) {
            line[lines[j]] = i;
            place[lines[j]] = j - at[i];
            if (j > at[i]) {
                from[count] = lines[j - 1];
                to[count++] = lines[j];
            }
        }
    for (int i = 0; i < m; i++) {
        from[count] = u[i];
        to[count++] = v[i];
    }
    int* out_at = (int*)calloc(n + 2, sizeof(int));
    int* into_at = (int*)calloc(n + 2, sizeof(int));
    int* out = grouped(n, count, from, to, out_at);
    int* into = grouped(n, count, to, from, into_at);
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* fill = (int*)calloc(n + 2, sizeof(int));
    int* ends = (int*)calloc(count + 1, sizeof(int));
    int* first = (int*)malloc((size_t)(n + 1) * k * sizeof(int));
    int found = 0;
    for (int s = 1; s <= n; s++) {
        fill[s] = out_at[s];
        waiting[s] = into_at[s + 1] - into_at[s];
        if (waiting[s] == 0) order[found++] = s;
    }
    for (int i = 0; i < found; i++)
        for (int j = out_at[order[i]]; j < out_at[order[i] + 1]; j++)
            if (--waiting[out[j]] == 0) order[found++] = out[j];
    for (int i = 0; i < n; i++)
        for (int j = into_at[order[i]]; j < into_at[order[i] + 1]; j++) ends[fill[into[j]]++] = order[i];
    int far = n + 1, spare = 0;
    for (int i = n - 1; i >= 0; i--) {
        int s = order[i];
        int* mine = first + (size_t)s * k;
        for (int c = 0; c < k; c++) mine[c] = far;
        for (int j = out_at[s]; j < out_at[s + 1]; j++) {
            int x = ends[j];
            const int* theirs = first + (size_t)x * k;
            if (mine[line[x]] <= place[x]) {
                spare++;
                continue;
            }
            for (int c = 0; c < k; c++)
                if (theirs[c] < mine[c]) mine[c] = theirs[c];
        }
        mine[line[s]] = place[s];
    }
    free(line);
    free(place);
    free(from);
    free(to);
    free(out_at);
    free(into_at);
    free(out);
    free(into);
    free(waiting);
    free(order);
    free(fill);
    free(ends);
    free(first);
    return spare;
}

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    int* lines = (int*)calloc(n, sizeof(int));
    int* at = (int*)calloc(k + 1, sizeof(int));
    int* u = (int*)calloc(m + 1, sizeof(int));
    int* v = (int*)calloc(m + 1, sizeof(int));
    for (int i = 0; i < k; i++) {
        int len;
        scanf("%d", &len);
        at[i + 1] = at[i] + len;
        for (int j = at[i]; j < at[i + 1]; j++) scanf("%d", &lines[j]);
    }
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%d\n", spare_hops(n, k, m, lines, at, u, v));
    return 0;
}
