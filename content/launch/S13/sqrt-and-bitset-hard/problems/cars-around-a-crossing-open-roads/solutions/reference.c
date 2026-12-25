#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LIMIT 400
static int *near_[50002], *hubs[50002], *ways[50002];
static int degree[50002], hub_count[50002], code[50002], busy;

static int* line_of(int v) {
    if (!ways[v]) ways[v] = (int*)calloc(busy, sizeof(int));
    return ways[v];
}

/* the road between a and the quiet crossing b counts now (+1) or no more (-1) */
static void meet(int a, int b, int sign) {
    if (!hub_count[b]) return;
    int* mine = line_of(a);
    for (int k = 0; k < hub_count[b]; k++) mine[code[hubs[b][k]]] += sign;
    if (code[a] < 0) return;
    for (int k = 0; k < degree[b]; k++) {
        int v = near_[b][k];
        if (v != a) line_of(v)[code[a]] += sign;
    }
}

static void drop(int* list, int* size, int x) {
    int k = 0;
    while (list[k] != x) k++;
    list[k] = list[--*size];
}

/* Road i joins from[i] and to[i] (index 0 is not used). Event i is what[i], who[i], x[i] (x is 0 if it is not a green signal).
   Fills answers and returns how many there are. */
int cars_around(int n, int m, const int* from, const int* to, int q, const int* what, const int* who, const int* x,
                long long* answers) {
    for (int i = 1; i <= m; i++) {
        degree[from[i]]++;
        degree[to[i]]++;
    }
    for (int v = 1; v <= n; v++) {
        near_[v] = (int*)malloc((degree[v] + 1) * sizeof(int));
        code[v] = degree[v] > LIMIT ? busy++ : -1;
        degree[v] = 0;
    }
    for (int i = 1; i <= m; i++) {
        int a = from[i], b = to[i];
        near_[a][degree[a]++] = b;
        near_[b][degree[b]++] = a;
        if (code[a] >= 0) hub_count[b]++;
        if (code[b] >= 0) hub_count[a]++;
    }
    for (int v = 1; v <= n; v++) {
        hubs[v] = (int*)malloc((hub_count[v] + 1) * sizeof(int));
        for (int k = 0, j = 0; k < degree[v]; k++) {
            if (code[near_[v][k]] >= 0) hubs[v][j++] = near_[v][k];
        }
    }
    for (int b = 1; b <= n; b++) {
        if (code[b] >= 0 || !hub_count[b]) continue;
        for (int k = 0; k < degree[b]; k++) {
            int* mine = line_of(near_[b][k]);
            for (int j = 0; j < hub_count[b]; j++) mine[code[hubs[b][j]]]++;
        }
    }
    long long* cars = (long long*)calloc(n + 1, sizeof(long long));
    long long* sent = (long long*)calloc(busy + 1, sizeof(long long));
    long long* held = (long long*)calloc(busy + 1, sizeof(long long));
    char* closed = (char*)calloc(m + 1, 1);
    int made = 0;
    for (int i = 0; i < q; i++) {
        int v = who[i];
        if (what[i] < 3) {
            const int* list = code[v] < 0 ? near_[v] : hubs[v];
            int size = code[v] < 0 ? degree[v] : hub_count[v];
            if (what[i] == 1) {
                if (code[v] >= 0) sent[code[v]] += x[i];
                else if (ways[v]) {
                    for (int h = 0; h < busy; h++) held[h] += (long long)x[i] * ways[v][h];
                }
                for (int k = 0; k < size; k++) cars[list[k]] += x[i];
            } else {
                long long total = code[v] >= 0 ? held[code[v]] : 0;
                if (ways[v]) {
                    for (int h = 0; h < busy; h++) total += sent[h] * ways[v][h];
                }
                for (int k = 0; k < size; k++) total += cars[list[k]];
                answers[made++] = total;
            }
            continue;
        }
        int ends[2] = {from[v], to[v]};
        for (int side = 0; side < 2 && !closed[v]; side++) {
            int a = ends[side], b = ends[1 - side];
            if (code[b] >= 0) continue;
            meet(a, b, -1);
            if (code[a] < 0) continue;
            long long late = sent[code[a]];
            for (int k = 0; k < hub_count[b]; k++) held[code[hubs[b][k]]] += late;
            cars[b] += late;
            held[code[a]] -= cars[b];
        }
        for (int side = 0; side < 2; side++) {
            int a = ends[side], b = ends[1 - side];
            if (closed[v]) {
                if (code[a] < 0) near_[a][degree[a]++] = b;
                if (code[b] >= 0) hubs[a][hub_count[a]++] = b;
            } else {
                if (code[a] < 0) drop(near_[a], &degree[a], b);
                if (code[b] >= 0) drop(hubs[a], &hub_count[a], b);
            }
        }
        for (int side = 0; side < 2 && closed[v]; side++) {
            int a = ends[side], b = ends[1 - side];
            if (code[b] >= 0) continue;
            meet(a, b, 1);
            if (code[a] < 0) continue;
            long long late = sent[code[a]];
            held[code[a]] += cars[b];
            for (int k = 0; k < hub_count[b]; k++) held[code[hubs[b][k]]] -= late;
            cars[b] -= late;
        }
        closed[v] ^= 1;
    }
    free(cars);
    free(sent);
    free(held);
    free(closed);
    return made;
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* from = (int*)calloc(m + 1, sizeof(int));
    int* to = (int*)calloc(m + 1, sizeof(int));
    for (int i = 1; i <= m; i++) scanf("%d %d", &from[i], &to[i]);
    int* what = (int*)calloc(q, sizeof(int));
    int* who = (int*)calloc(q, sizeof(int));
    int* x = (int*)calloc(q, sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &what[i], &who[i]);
        if (what[i] == 1) scanf("%d", &x[i]);
    }
    int made = cars_around(n, m, from, to, q, what, who, x, answers);
    for (int i = 0; i < made; i++) printf("%lld\n", answers[i]);
    return 0;
}
