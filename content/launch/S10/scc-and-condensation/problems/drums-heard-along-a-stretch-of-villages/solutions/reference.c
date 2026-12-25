#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int unvisited_from(int* skip, int x) {
    while (skip[x] != x) x = skip[x] = skip[skip[x]];
    return x;
}

static void refresh(int* tree, int node) {
    for (node /= 2; node > 0; node /= 2) tree[node] = tree[2 * node] > tree[2 * node + 1] ? tree[2 * node] : tree[2 * node + 1];
}
/* The drum of village i is heard in l[i]..r[i]. Returns the number of parties and writes the biggest size. */
int drum_groups(int n, const int* l, const int* r, int* biggest_size) {
    int* skip = (int*)malloc((n + 2) * sizeof(int));
    int* finished = (int*)malloc(n * sizeof(int));
    int* work = (int*)malloc((n + 1) * sizeof(int));
    for (int x = 0; x < n + 2; x++) skip[x] = x;
    int done = 0, depth = 0;
    for (int start = 1; start <= n; start++) {
        if (unvisited_from(skip, start) != start) continue;
        skip[start] = start + 1;
        work[depth++] = start;
        while (depth > 0) {
            int u = work[depth - 1];
            int v = unvisited_from(skip, l[u]);
            if (v <= r[u]) {
                skip[v] = v + 1;
                work[depth++] = v;
            } else {
                finished[done++] = u;
                depth--;
            }
        }
    }
    int* upto = (int*)calloc(n + 1, sizeof(int));
    int* at = (int*)calloc(n + 1, sizeof(int));
    int* by_left = (int*)malloc(n * sizeof(int));
    int* place = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) upto[l[i]]++;
    for (int x = 1; x <= n; x++) upto[x] += upto[x - 1];
    for (int i = 1; i <= n; i++) {
        int p = upto[l[i] - 1] + at[l[i]]++;
        by_left[p] = i;
        place[i] = p;
    }
    int leaves = 1;
    while (leaves < n) leaves *= 2;
    int* tree = (int*)calloc(2 * leaves, sizeof(int));
    for (int p = 0; p < n; p++) tree[leaves + p] = r[by_left[p]];
    for (int node = leaves - 1; node > 0; node--) tree[node] = tree[2 * node] > tree[2 * node + 1] ? tree[2 * node] : tree[2 * node + 1];
    char* taken = (char*)calloc(n + 1, 1);
    int parties = 0, biggest = 0;
    for (int k = n - 1; k >= 0; k--) {
        int start = finished[k];
        if (taken[start]) continue;
        taken[start] = 1;
        tree[leaves + place[start]] = 0;
        refresh(tree, leaves + place[start]);
        parties++;
        int size = 0, held = 0;
        work[held++] = start;
        while (held > 0) {
            int x = work[--held];
            size++;
            while (tree[1] >= x) {
                int node = 1;
                while (node < leaves) {
                    node *= 2;
                    if (tree[node] < x) node++;
                }
                if (node - leaves >= upto[x]) break;
                int i = by_left[node - leaves];
                taken[i] = 1;
                tree[node] = 0;
                refresh(tree, node);
                work[held++] = i;
            }
        }
        if (size > biggest) biggest = size;
    }
    free(skip), free(finished), free(work), free(upto), free(at), free(by_left), free(place), free(tree), free(taken);
    *biggest_size = biggest;
    return parties;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* l = (int*)malloc((n + 1) * sizeof(int));
    int* r = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d", &l[i], &r[i]);
    int biggest;
    int parties = drum_groups(n, l, r, &biggest);
    printf("%d %d\n", parties, biggest);
    return 0;
}
