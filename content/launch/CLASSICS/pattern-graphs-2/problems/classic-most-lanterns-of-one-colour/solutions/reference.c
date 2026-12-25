#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* s[i - 1] is the colour of stall i; lane i goes from from[i] to to[i]. Return the score, or -1. */
int most_same_colour(int n, const char* s, int m, const int* from, const int* to) {
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(m + 1, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* seen = (int*)calloc((size_t)(n + 1) * 26, sizeof(int));
    for (int i = 0; i < m; i++) {
        next[i + 1] = first[from[i]];
        first[from[i]] = i + 1;
        waiting[to[i]]++;
    }
    int size = 0, best = 0;
    for (int u = 1; u <= n; u++)
        if (waiting[u] == 0) order[size++] = u;
    for (int head = 0; head < size; head++) {
        int u = order[head];
        int* mine = seen + 26 * u;
        int colour = s[u - 1] - 'a';
        mine[colour]++;
        if (mine[colour] > best) best = mine[colour];
        for (int e = first[u]; e; e = next[e]) {
            int v = to[e - 1];
            for (int c = 0; c < 26; c++)
                if (mine[c] > seen[26 * v + c]) seen[26 * v + c] = mine[c];
            if (--waiting[v] == 0) order[size++] = v;
        }
    }
    free(first);
    free(next);
    free(waiting);
    free(order);
    free(seen);
    return size == n ? best : -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char* s = (char*)calloc(n + 1, 1);
    if (scanf("%s", s) != 1) return 0;
    int* from = (int*)calloc(m + 1, sizeof(int));
    int* to = (int*)calloc(m + 1, sizeof(int));
    for (int i = 0; i < m; i++) if (scanf("%d %d", &from[i], &to[i]) != 2) return 0;
    printf("%d\n", most_same_colour(n, s, m, from, to));
    return 0;
}
