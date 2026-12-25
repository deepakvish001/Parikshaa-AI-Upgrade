#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* bell has '0' or '1' for spot i + 1; path i goes from from[i] to to[i]. Write W, L, D into res. */
void judge_spots(int n, const char* bell, int m, const int* from, const int* to, char* res) {
    int* head = (int*)malloc(n * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    int* left = (int*)calloc(n, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int u = 0; u < n; u++) head[u] = -1;
    for (int i = 0; i < m; i++) {
        int u = from[i] - 1, v = to[i] - 1;
        next[i] = head[v];
        head[v] = i;
        left[u]++;
    }
    int size = 0;
    for (int u = 0; u < n; u++) {
        res[u] = 'D';
        if (left[u] == 0) { res[u] = 'L'; order[size++] = u; }
    }
    for (int i = 0; i < size; i++) {
        int v = order[i];
        int good = (res[v] == 'W') == (bell[v] == '1');
        for (int e = head[v]; e >= 0; e = next[e]) {
            int u = from[e] - 1;
            left[u]--;
            if (res[u] == 'D' && (good || left[u] == 0)) {
                res[u] = good ? 'W' : 'L';
                order[size++] = u;
            }
        }
    }
    free(head);
    free(next);
    free(left);
    free(order);
}

int main(void) {
    int n, m;
    static char bell[50005], res[50005];
    static int from[60005], to[60005];
    if (scanf("%d %d %50001s", &n, &m, bell) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    judge_spots(n, bell, m, from, to, res);
    res[n] = 0;
    printf("%s\n", res);
    return 0;
}
