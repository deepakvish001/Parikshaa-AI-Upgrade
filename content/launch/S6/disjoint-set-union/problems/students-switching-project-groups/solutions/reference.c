#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

/* Event i is (t[i], x[i], y[i]); y[i] is 0 for types 3 and 4. Print "size groups" per type 4. */
void group_ledger(int n, int q, const int* t, const int* x, const int* y) {
    int top = n + 1 + q;
    int* parent = (int*)malloc(top * sizeof(int));
    int* members = (int*)calloc(top, sizeof(int));
    int* node = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < top; i++) parent[i] = i;
    for (int i = 1; i <= n; i++) {
        members[i] = 1;
        node[i] = i;
    }
    int used = n + 1, groups = n;
    for (int i = 0; i < q; i++) {
        int who = x[i];
        int a = root(parent, node[who]);
        if (t[i] == 1) {
            int b = root(parent, node[y[i]]);
            if (a != b) {
                if (members[a] < members[b]) {
                    int hold = a;
                    a = b;
                    b = hold;
                }
                parent[b] = a;
                members[a] += members[b];
                groups--;
            }
        } else if (t[i] == 2) {
            int b = root(parent, node[y[i]]);
            if (a != b) {
                members[a]--;
                if (members[a] == 0) groups--;
                node[who] = used++;
                parent[node[who]] = b;
                members[b]++;
            }
        } else if (t[i] == 3) {
            if (members[a] > 1) {
                members[a]--;
                node[who] = used++;
                members[node[who]] = 1;
                groups++;
            }
        } else {
            printf("%d %d\n", members[a], groups);
        }
    }
    free(parent);
    free(members);
    free(node);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* t = (int*)malloc(q * sizeof(int));
    int* x = (int*)malloc(q * sizeof(int));
    int* y = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &t[i], &x[i]);
        if (t[i] <= 2) scanf("%d", &y[i]);
    }
    group_ledger(n, q, t, x, y);
    free(t);
    free(x);
    free(y);
    return 0;
}
