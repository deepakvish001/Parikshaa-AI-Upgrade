#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes round r (from 0) to spots[r * n .. r * n + n - 1] and returns the number of rounds (at most 15). */
int deal_plan(int n, int p, int* deck, int* spots) {
    int* place = (int*)calloc(n + 1, sizeof(int));
    int* code = (int*)calloc(n + 1, sizeof(int));
    int* after = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) place[deck[i]] = i;
    int k = 0;
    long long codes = 1, power = 1;
    while (1) {
        for (int v = 2; v <= n; v++) code[v] = code[v - 1] + ((place[v] < place[v - 1]) == (k % 2 == 0));
        if (codes > code[n]) break;
        k++;
        codes *= p;
    }
    for (int r = 1; r <= k; r++) {
        int end[10] = {0};
        int* now = spots + (long)(r - 1) * n;
        for (int i = 0; i < n; i++) {
            int s = (int)(code[deck[i]] / power % p);
            if ((k - r) % 2) s = p - 1 - s;
            now[i] = s + 1;
            end[s]++;
        }
        for (int s = 1; s < p; s++) end[s] += end[s - 1];
        for (int i = 0; i < n; i++) after[--end[now[i] - 1]] = deck[i];
        memcpy(deck, after, n * sizeof(int));
        power *= p;
    }
    free(place);
    free(code);
    free(after);
    return k;
}

int main(void) {
    int n, p;
    if (scanf("%d %d", &n, &p) != 2) return 0;
    int* deck = (int*)malloc(n * sizeof(int));
    int* spots = (int*)malloc(16L * n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &deck[i]);
    int k = deal_plan(n, p, deck, spots);
    printf("%d\n", k);
    for (int r = 0; r < k; r++)
        for (int i = 0; i < n; i++) {
            putchar('0' + spots[(long)r * n + i]);
            putchar(i + 1 < n ? ' ' : '\n');
        }
    free(deck);
    free(spots);
    return 0;
}
