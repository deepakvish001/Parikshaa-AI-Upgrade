#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* friendship i joins a[i] and b[i]. Returns the member and writes the common friends. */
int suggest_friend(int n, int m, const int* a, const int* b, int s, int* shared) {
    char* direct = (char*)calloc(n + 1, 1);
    int* common = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < m; i++) {
        if (a[i] == s) direct[b[i]] = 1;
        if (b[i] == s) direct[a[i]] = 1;
    }
    for (int i = 0; i < m; i++) {
        if (direct[a[i]]) common[b[i]]++;
        if (direct[b[i]]) common[a[i]]++;
    }
    int best = 0;
    for (int v = 1; v <= n; v++)
        if (v != s && !direct[v] && common[v] > common[best]) best = v;
    *shared = best ? common[best] : 0;
    free(direct);
    free(common);
    return best;
}

int main(void) {
    int n, m, s;
    if (scanf("%d %d %d", &n, &m, &s) != 3) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int shared;
    int v = suggest_friend(n, m, a, b, s, &shared);
    printf("%d %d\n", v, shared);
    return 0;
}
