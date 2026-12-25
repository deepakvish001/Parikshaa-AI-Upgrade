#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root(int* p, int x) {
    while (p[x] != x) x = p[x] = p[p[x]];
    return x;
}

/* from[i] -> to[i] are the m transfers. Write the extra trips into first and second, return their number. */
int add_trips(int n, int m, const int* from, const int* to, int* first, int* second) {
    int* balance = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)malloc(sizeof(int) * (n + 1));
    char* used = (char*)calloc(n + 1, 1);
    for (int i = 0; i <= n; i++) parent[i] = i;
    for (int i = 0; i < m; i++) {
        balance[from[i]]++;
        balance[to[i]]--;
        used[from[i]] = used[to[i]] = 1;
        parent[root(parent, from[i])] = root(parent, to[i]);
    }
    /* per group: one member, and linked stacks of the branches that need a start or an end */
    int* index = (int*)malloc(sizeof(int) * (n + 1));
    int* some = (int*)malloc(sizeof(int) * (n + 1));
    int* head_s = (int*)malloc(sizeof(int) * (n + 1));
    int* head_e = (int*)malloc(sizeof(int) * (n + 1));
    int cap = 2 * m + 2;
    int* val = (int*)malloc(sizeof(int) * cap);
    int* nxt_item = (int*)malloc(sizeof(int) * cap);
    int items = 0, groups = 0, k = 0;
    for (int i = 0; i <= n; i++) index[i] = -1;
    for (int x = 1; x <= n; x++) {
        if (!used[x]) continue;
        int r = root(parent, x);
        if (index[r] < 0) {
            index[r] = groups;
            some[groups] = x;
            head_s[groups] = -1;
            head_e[groups] = -1;
            groups++;
        }
        int g = index[r];
        for (int c = balance[x]; c < 0; c++) {
            val[items] = x;
            nxt_item[items] = head_s[g];
            head_s[g] = items++;
        }
        for (int c = 0; c < balance[x]; c++) {
            val[items] = x;
            nxt_item[items] = head_e[g];
            head_e[g] = items++;
        }
    }
    if (groups > 1) {
        for (int i = 0; i < groups; i++) {
            int j = (i + 1) % groups;
            int a = some[i], b = some[j];
            if (head_s[i] >= 0) {
                a = val[head_s[i]];
                head_s[i] = nxt_item[head_s[i]];
            }
            if (head_e[j] >= 0) {
                b = val[head_e[j]];
                head_e[j] = nxt_item[head_e[j]];
            }
            first[k] = a;
            second[k] = b;
            k++;
        }
    }
    int g = 0, h = 0, s = -1, e = -1;
    while (1) {
        while (s < 0 && g < groups) s = head_s[g++];
        while (e < 0 && h < groups) e = head_e[h++];
        if (s < 0 || e < 0) break;
        first[k] = val[s];
        second[k] = val[e];
        k++;
        s = nxt_item[s];
        e = nxt_item[e];
    }
    free(balance);
    free(parent);
    free(used);
    free(index);
    free(some);
    free(head_s);
    free(head_e);
    free(val);
    free(nxt_item);
    return k;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* from = (int*)malloc(sizeof(int) * (m + 1));
    int* to = (int*)malloc(sizeof(int) * (m + 1));
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    int* first = (int*)malloc(sizeof(int) * (2 * m + 2));
    int* second = (int*)malloc(sizeof(int) * (2 * m + 2));
    int k = add_trips(n, m, from, to, first, second);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%d %d\n", first[i], second[i]);
    free(first);
    free(second);
    free(from);
    free(to);
    return 0;
}
