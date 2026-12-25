#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_root(int* root, int x) {
    while (root[x] != x) {
        root[x] = root[root[x]];
        x = root[x];
    }
    return x;
}

/* link i goes from from[i] to to[i]. Returns the position of the link to remove. */
int extra_link(int n, const int* from, const int* to) {
    int* into = (int*)malloc(sizeof(int) * (n + 1));
    int* root = (int*)malloc(sizeof(int) * (n + 1));
    for (int s = 0; s <= n; s++) {
        into[s] = -1;
        root[s] = s;
    }
    int first = -1, second = -1;
    for (int i = 0; i < n; i++) {
        if (into[to[i]] >= 0) {
            first = into[to[i]];
            second = i;
        } else {
            into[to[i]] = i;
        }
    }
    int answer = second;
    for (int i = 0; i < n; i++) {
        if (i == second) continue;
        int a = find_root(root, from[i]), b = find_root(root, to[i]);
        if (a == b) {
            answer = first >= 0 ? first : i;
            break;
        }
        root[b] = a;
    }
    free(into);
    free(root);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* from = (int*)malloc(sizeof(int) * n);
    int* to = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d %d", &from[i], &to[i]);
    int i = extra_link(n, from, to);
    printf("%d %d\n", from[i], to[i]);
    free(from);
    free(to);
    return 0;
}
