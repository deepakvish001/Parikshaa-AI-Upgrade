#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Sorts the nodes 1..top along the edges from[i] -> to[i]; returns how many could be placed. */
static int sort_all(int top, int edges, const int* from, const int* to, int* queue) {
    int* first = (int*)malloc((top + 1) * sizeof(int));
    int* link = (int*)malloc((edges + 1) * sizeof(int));
    int* wait = (int*)calloc(top + 1, sizeof(int));
    for (int v = 0; v <= top; v++) first[v] = -1;
    for (int i = 0; i < edges; i++) {
        link[i] = first[from[i]];
        first[from[i]] = i;
        wait[to[i]]++;
    }
    int size = 0;
    for (int v = 1; v <= top; v++)
        if (wait[v] == 0) queue[size++] = v;
    for (int head = 0; head < size; head++) {
        for (int i = first[queue[head]]; i >= 0; i = link[i])
            if (--wait[to[i]] == 0) queue[size++] = to[i];
    }
    free(first);
    free(link);
    free(wait);
    return size;
}

/* Rule i says player before[i] stands before player after[i]. Fill order[0..n-1] and return 1, or return 0. */
int order_players(int n, int m, const int* squad, int k, const int* before, const int* after, int* order) {
    int* group = (int*)malloc((n + 1) * sizeof(int));
    int groups = m;
    for (int i = 1; i <= n; i++) group[i] = squad[i - 1] == 0 ? ++groups : squad[i - 1];
    int* in_from = (int*)malloc((k + 1) * sizeof(int));
    int* in_to = (int*)malloc((k + 1) * sizeof(int));
    int* out_from = (int*)malloc((k + 1) * sizeof(int));
    int* out_to = (int*)malloc((k + 1) * sizeof(int));
    int inner = 0, outer = 0;
    for (int i = 0; i < k; i++) {
        int a = before[i], b = after[i];
        if (group[a] == group[b]) {
            in_from[inner] = a;
            in_to[inner++] = b;
        } else {
            out_from[outer] = group[a];
            out_to[outer++] = group[b];
        }
    }
    int* players = (int*)malloc((n + 1) * sizeof(int));
    int* blocks = (int*)malloc((groups + 1) * sizeof(int));
    int placed = sort_all(n, inner, in_from, in_to, players);
    int sorted = sort_all(groups, outer, out_from, out_to, blocks);
    int ok = placed == n && sorted == groups;
    if (ok) {
        int* first = (int*)malloc((groups + 1) * sizeof(int));
        int* link = (int*)malloc((n + 1) * sizeof(int));
        for (int g = 0; g <= groups; g++) first[g] = 0;
        for (int i = n - 1; i >= 0; i--) {
            int p = players[i];
            link[p] = first[group[p]];
            first[group[p]] = p;
        }
        int size = 0;
        for (int i = 0; i < groups; i++)
            for (int p = first[blocks[i]]; p != 0; p = link[p]) order[size++] = p;
        free(first);
        free(link);
    }
    free(group);
    free(in_from);
    free(in_to);
    free(out_from);
    free(out_to);
    free(players);
    free(blocks);
    return ok;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* squad = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++)
        if (scanf("%d", &squad[i]) != 1) return 0;
    int* before = (int*)malloc((k + 1) * sizeof(int));
    int* after = (int*)malloc((k + 1) * sizeof(int));
    for (int i = 0; i < k; i++)
        if (scanf("%d %d", &before[i], &after[i]) != 2) return 0;
    int* order = (int*)malloc(n * sizeof(int));
    if (order_players(n, m, squad, k, before, after, order)) {
        for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", order[i]);
        printf("\n");
    } else {
        printf("-1\n");
    }
    free(squad);
    free(before);
    free(after);
    free(order);
    return 0;
}
