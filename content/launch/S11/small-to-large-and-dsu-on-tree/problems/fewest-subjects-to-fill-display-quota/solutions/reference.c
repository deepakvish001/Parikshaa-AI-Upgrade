#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void change(int* groups, int* books, int n, int frequency, int sign) {
    for (int i = n + 1 - frequency; i <= n; i += i & -i) {
        groups[i] += sign;
        books[i] += sign * frequency;
    }
}
/* All arrays are 1-indexed; parent[1] is 0. Writes the answers for branches 1..n into answer[0..n-1]. */
void min_subjects(int n, const int* parent, const int* subject, const int* quota, int* answer) {
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* start = (int*)calloc(n + 1, sizeof(int));
    int* freeAt = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int v = 1; v <= n; v++) size[v] = 1;
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        size[p] += size[v];
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    for (int v = 1; v <= n; v++) {
        int p = parent[v];
        if (v > 1) {
            if (heavy[p] == v) start[v] = start[p] + 1;
            else { start[v] = freeAt[p]; freeAt[p] += size[v]; }
        }
        freeAt[v] = start[v] + 1 + (heavy[v] ? size[heavy[v]] : 0);
        order[start[v]] = v;
    }
    int* cnt = (int*)calloc(n + 1, sizeof(int));
    int* groups = (int*)calloc(n + 1, sizeof(int));
    int* books = (int*)calloc(n + 1, sizeof(int));
    int top = 1;
    while (top * 2 <= n) top *= 2;
    for (int i = 0; i < n; i++) answer[i] = -1;
    for (int first = n - 1; first >= 0; first--) {
        int head = order[first];
        if (head > 1 && heavy[parent[head]] == head) continue;
        int last = first;
        while (heavy[order[last]]) last++;
        for (int at = last; at >= first; at--) {
            int v = order[at];
            int k = at + 1 + (heavy[v] ? size[heavy[v]] : 0);
            for (int x = v; x != 0; x = k < at + size[v] ? order[k++] : 0) {
                int s = subject[x];
                if (cnt[s]) change(groups, books, n, cnt[s], -1);
                change(groups, books, n, ++cnt[s], 1);
            }
            if (quota[v] <= size[v]) {
                int need = quota[v], place = 0, got = 0, picked = 0;
                for (int step = top; step; step >>= 1)
                    if (place + step <= n && got + books[place + step] < need) {
                        place += step;
                        got += books[place];
                        picked += groups[place];
                    }
                int frequency = n - place;
                answer[v - 1] = picked + (need - got + frequency - 1) / frequency;
            }
        }
        for (int k = first; k < first + size[head]; k++) {
            int s = subject[order[k]];
            if (cnt[s]) {
                change(groups, books, n, cnt[s], -1);
                cnt[s] = 0;
            }
        }
    }
    free(size); free(heavy); free(start); free(freeAt); free(order); free(cnt); free(groups); free(books);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* subject = (int*)calloc(n + 1, sizeof(int));
    int* quota = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &subject[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &quota[i]);
    min_subjects(n, parent, subject, quota, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
