#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* trail i goes from a[i] to b[i], with a[i] < b[i]. Returns the routes from 1 to n mod 1000000007. */
int count_routes(int n, int m, const int* a, const int* b) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((m + 1) * sizeof(int));
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        nxt[i] = head[a[i]];
        head[a[i]] = i;
    }
    ways[1] = 1;
    for (int u = 1; u <= n; u++) {
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            ways[b[e]] = (ways[b[e]] + ways[u]) % 1000000007;
        }
    }
    int answer = (int)ways[n];
    free(head);
    free(nxt);
    free(ways);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", count_routes(n, m, a, b));
    free(a);
    free(b);
    return 0;
}
