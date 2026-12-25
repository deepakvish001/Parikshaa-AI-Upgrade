#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i], colour[i] ('R' or 'B') for i = 1..n. Write the three counts into result. */
void pole_pairs(int n, const int* parent, const char* colour, long long* result) {
    int* blue = (int*)calloc(n + 1, sizeof(int));
    int* red = (int*)calloc(n + 1, sizeof(int));
    int* above = (int*)calloc(n + 1, sizeof(int));
    int* node = (int*)calloc(n + 1, sizeof(int));
    int* twin = (int*)calloc(n + 1, sizeof(int));
    char* side = (char*)calloc(n + 1, 1);
    long long* same = (long long*)calloc(n + 1, sizeof(long long));
    int nodes = 1;
    for (int i = 1; i <= n; i++) {
        int p = node[parent[i]];
        int child = colour[i] == 'R' ? red[p] : blue[p];
        if (child == 0) {
            child = nodes++;
            if (colour[i] == 'R') red[p] = child;
            else blue[p] = child;
            above[child] = p;
            side[child] = colour[i];
        }
        node[i] = child;
        same[child]++;
    }
    long long* inside = (long long*)calloc(n + 1, sizeof(long long));
    long long* start = (long long*)calloc(n + 1, sizeof(long long));
    long long* before = (long long*)calloc(n + 1, sizeof(long long));
    long long* lower = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 0; v < nodes; v++) inside[v] = same[v];
    for (int v = nodes - 1; v > 0; v--) inside[above[v]] += inside[v];
    for (int v = 0; v < nodes; v++) {
        int p = above[v];
        if (v > 0) start[v] = side[v] == 'R' ? before[p] + same[p] : start[p];
        before[v] = start[v] + (blue[v] ? inside[blue[v]] : 0);
    }
    long long rani = 0, equal = 0;
    for (int v = 1; v < nodes; v++) {
        int q = twin[above[v]];
        int want = q < 0 ? 0 : side[v] == 'R' ? blue[q] : red[q];
        twin[v] = want > 0 ? want : -1;
        if (want > 0) lower[v] = before[want];
        else if (q < 0) lower[v] = lower[above[v]];
        else lower[v] = side[v] == 'R' ? before[q] : before[q] + same[q];
        long long opposite = want > 0 ? same[want] : 0;
        equal += same[v] * opposite;
        rani += same[v] * (n - lower[v] - opposite);
    }
    if (red[0]) rani -= inside[red[0]];  /* a design is not a pair with itself */
    rani /= 2;
    equal /= 2;
    result[0] = rani;
    result[1] = equal;
    result[2] = (long long)n * (n - 1) / 2 - rani - equal;
    free(blue);
    free(red);
    free(above);
    free(node);
    free(twin);
    free(side);
    free(same);
    free(inside);
    free(start);
    free(before);
    free(lower);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    char* colour = (char*)calloc(n + 2, 1);
    for (int i = 1; i <= n; i++) scanf("%d", &parent[i]);
    scanf("%s", colour + 1);
    long long result[3];
    pole_pairs(n, parent, colour, result);
    printf("%lld %lld %lld\n", result[0], result[1], result[2]);
    free(parent);
    free(colour);
    return 0;
}
