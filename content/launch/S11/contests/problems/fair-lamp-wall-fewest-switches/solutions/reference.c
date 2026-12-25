#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[200005], flip[200005], members[200005], ones[200005];

static int root(int x) {
    if (parent[x] == x) return x;
    int top = root(parent[x]);
    flip[x] ^= flip[parent[x]];
    parent[x] = top;
    return top;
}
/* Returns the smallest number of switches to press, or -1. */
int fewest_switches(int r, int c, int k, const int* row, const int* col, const int* want) {
    int n = r + c;
    for (int v = 0; v < n; v++) {
        parent[v] = v;
        flip[v] = 0;
        members[v] = 1;
        ones[v] = 0;
    }
    for (int i = 0; i < k; i++) {
        int a = row[i] - 1, b = r + col[i] - 1;
        int x = root(a), y = root(b);
        int diff = flip[a] ^ flip[b] ^ want[i];
        if (x == y) {
            if (diff) return -1;
            continue;
        }
        if (members[x] < members[y]) {
            int t = x;
            x = y;
            y = t;
        }
        parent[y] = x;
        flip[y] = diff;
        ones[x] += diff ? members[y] - ones[y] : ones[y];
        members[x] += members[y];
    }
    int total = 0;
    for (int v = 0; v < n; v++)
        if (parent[v] == v) total += ones[v] < members[v] - ones[v] ? ones[v] : members[v] - ones[v];
    return total;
}

int main(void) {
    int r, c, k;
    if (scanf("%d %d %d", &r, &c, &k) != 3) return 0;
    int* row = (int*)malloc(k * sizeof(int));
    int* col = (int*)malloc(k * sizeof(int));
    int* want = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < k; i++)
        if (scanf("%d %d %d", &row[i], &col[i], &want[i]) != 3) return 0;
    printf("%d\n", fewest_switches(r, c, k, row, col, want));
    free(row);
    free(col);
    free(want);
    return 0;
}
