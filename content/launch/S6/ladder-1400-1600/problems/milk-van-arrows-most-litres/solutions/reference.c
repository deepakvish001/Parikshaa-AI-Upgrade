#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* nxt[i] and milk[i] belong to village i, for i = 1..n. Returns the village and writes the litres. */
int best_start(int n, const int* nxt, const long long* milk, long long* litres) {
    int* into = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(sizeof(int) * (n + 1));
    int* loop = (int*)malloc(sizeof(int) * (n + 1));
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    int size = 0;
    for (int i = 1; i <= n; i++) into[nxt[i]]++;
    for (int i = 1; i <= n; i++)
        if (into[i] == 0) order[size++] = i;
    for (int k = 0; k < size; k++) {
        int b = nxt[order[k]];
        if (--into[b] == 0) order[size++] = b;
    }
    for (int s = 1; s <= n; s++) {
        if (into[s] <= 0) continue;
        int length = 0, at = s;
        long long whole = 0;
        while (into[at] > 0) {
            into[at] = 0;
            loop[length++] = at;
            whole += milk[at];
            at = nxt[at];
        }
        for (int k = 0; k < length; k++) total[loop[k]] = whole;
    }
    for (int k = size - 1; k >= 0; k--) total[order[k]] = milk[order[k]] + total[nxt[order[k]]];
    int best = 1;
    for (int i = 2; i <= n; i++)
        if (total[i] > total[best]) best = i;
    *litres = total[best];
    free(into);
    free(order);
    free(loop);
    free(total);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    long long* milk = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &milk[i]);
    long long litres;
    int village = best_start(n, nxt, milk, &litres);
    printf("%d %lld\n", village, litres);
    free(nxt);
    free(milk);
    return 0;
}
