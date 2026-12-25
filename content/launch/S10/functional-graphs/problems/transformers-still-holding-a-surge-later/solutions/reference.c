#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* to[i] for i = 1..n. Writes the answer for each of the q values of ks into answer. */
void live_transformers(int n, const int* to, int q, const long long* ks, int* answer) {
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* height = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* at_least = (int*)calloc(n + 2, sizeof(int));
    int size = 0;
    for (int i = 1; i <= n; i++) waiting[to[i]]++;
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order[size++] = i;
    for (int head = 0; head < size; head++) {
        int v = order[head], w = to[v];
        if (height[v] + 1 > height[w]) height[w] = height[v] + 1;
        if (--waiting[w] == 0) order[size++] = w;
    }
    for (int i = 0; i < size; i++) at_least[height[order[i]]]++;
    for (int h = n; h >= 0; h--) at_least[h] += at_least[h + 1];
    for (int i = 0; i < q; i++)
        answer[i] = n - size + (ks[i] <= n ? at_least[ks[i]] : 0);
    free(waiting);
    free(height);
    free(order);
    free(at_least);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* to = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &to[i]);
    long long* ks = (long long*)calloc(q, sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%lld", &ks[i]);
    int* answer = (int*)calloc(q, sizeof(int));
    live_transformers(n, to, q, ks, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    free(to);
    free(ks);
    free(answer);
    return 0;
}
