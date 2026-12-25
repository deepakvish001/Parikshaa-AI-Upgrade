#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* path i goes from u[i] to v[i]. Fill rem[1..n] with the turns of a game with one tortoise on that bed. */
void judge_rounds(int n, int m, const int* u, const int* v, int* rem) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    int* into = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int x = 0; x <= n; x++) head[x] = -1;
    for (int e = 0; e < m; e++) {
        next[e] = head[u[e]];
        head[u[e]] = e;
        into[v[e]]++;
    }
    int size = 0;
    for (int x = 1; x <= n; x++)
        if (into[x] == 0) order[size++] = x;
    for (int i = 0; i < size; i++)
        for (int e = head[order[i]]; e >= 0; e = next[e])
            if (--into[v[e]] == 0) order[size++] = v[e];
    for (int i = n - 1; i >= 0; i--) {
        int x = order[i], low_even = -1, high = -1;
        for (int e = head[x]; e >= 0; e = next[e]) {
            int r = rem[v[e]];
            if (r % 2 == 0 && (low_even < 0 || r < low_even)) low_even = r;
            if (r > high) high = r;
        }
        if (low_even >= 0) rem[x] = 1 + low_even;
        else if (high >= 0) rem[x] = 1 + high;
        else rem[x] = 0;
    }
    free(head);
    free(next);
    free(into);
    free(order);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int* rem = (int*)calloc(n + 1, sizeof(int));
    judge_rounds(n, m, u, v, rem);
    for (int j = 0; j < q; j++) {
        int k, b, turns = -1;
        scanf("%d", &k);
        for (int i = 0; i < k; i++) {
            scanf("%d", &b);
            if (turns < 0 || rem[b] < turns) turns = rem[b];
        }
        printf("%s %d\n", turns % 2 ? "Asha" : "Bharat", turns);
    }
    free(u);
    free(v);
    free(rem);
    return 0;
}
