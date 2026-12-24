#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* returns the leader of x and leaves odd[x] as the bit from x to that leader */
static int root(int* parent, int* odd, int x) {
    int top = x, total = 0;
    while (parent[top] != top) {
        total ^= odd[top];
        top = parent[top];
    }
    while (x != top) {
        int next = parent[x], rest = total ^ odd[x];
        odd[x] = total;
        parent[x] = top;
        x = next;
        total = rest;
    }
    return top;
}

/* Rumour i is (t[i], a[i], b[i]). Print the answers and then the last line. */
void team_rumours(int n, int q, const int* t, const int* a, const int* b) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* odd = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    int groups = n, bad = 0;
    for (int i = 0; i < q; i++) {
        int ra = root(parent, odd, a[i]), rb = root(parent, odd, b[i]);
        int pa = a[i] == ra ? 0 : odd[a[i]], pb = b[i] == rb ? 0 : odd[b[i]];
        if (t[i] == 3) {
            puts(ra != rb ? "unknown" : pa != pb ? "different" : "same");
        } else if (ra == rb) {
            if ((pa ^ pb) != t[i] - 1) bad++;
        } else {
            if (size[ra] < size[rb]) {
                int hold = ra;
                ra = rb;
                rb = hold;
            }
            parent[rb] = ra;
            odd[rb] = pa ^ pb ^ (t[i] - 1);
            size[ra] += size[rb];
            groups--;
        }
    }
    long long ways = 1;
    for (int i = 0; i < groups; i++) ways = ways * 2 % 1000000007;
    printf("%d %lld\n", bad, ways);
    free(parent);
    free(size);
    free(odd);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* t = (int*)malloc(q * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &t[i], &a[i], &b[i]);
    team_rumours(n, q, t, a, b);
    free(t);
    free(a);
    free(b);
    return 0;
}
