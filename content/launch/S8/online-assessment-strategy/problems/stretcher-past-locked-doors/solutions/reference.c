#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long cost;
    int at;
} Item;

static void push_item(Item* h, int* n, long long cost, int at) {
    int i = (*n)++;
    while (i > 0 && h[(i - 1) / 2].cost > cost) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i].cost = cost;
    h[i].at = at;
}

static Item pop_item(Item* h, int* n) {
    Item top = h[0], last = h[--(*n)];
    int i = 0;
    while (2 * i + 1 < *n) {
        int s = 2 * i + 1;
        if (s + 1 < *n && h[s + 1].cost < h[s].cost) s++;
        if (h[s].cost >= last.cost) break;
        h[i] = h[s];
        i = s;
    }
    h[i] = last;
    return top;
}

/* cells holds the r rows one after another. Returns the doors and writes the moves; -1 if T cannot be reached. */
int stretcher_route(int r, int c, const char* cells, int* moves) {
    const long long big = 1000000;
    int total = r * c, start = 0, size = 0, doors = -1;
    long long* best = (long long*)malloc(total * sizeof(long long));
    Item* heap = (Item*)malloc((4 * total + 4) * sizeof(Item));
    for (int i = 0; i < total; i++) {
        best[i] = -1;
        if (cells[i] == 'S') start = i;
    }
    best[start] = 0;
    push_item(heap, &size, 0, start);
    const int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    *moves = 0;
    while (size > 0) {
        Item top = pop_item(heap, &size);
        if (top.cost > best[top.at]) continue;
        if (cells[top.at] == 'T') {
            doors = (int)(top.cost / big);
            *moves = (int)(top.cost % big);
            break;
        }
        for (int d = 0; d < 4; d++) {
            int a = top.at / c + dr[d], b = top.at % c + dc[d];
            if (a < 0 || a >= r || b < 0 || b >= c || cells[a * c + b] == '#') continue;
            int to = a * c + b;
            long long add = top.cost + 1 + (cells[to] == 'D' ? big : 0);
            if (best[to] < 0 || add < best[to]) {
                best[to] = add;
                push_item(heap, &size, add, to);
            }
        }
    }
    free(best);
    free(heap);
    return doors;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    char* cells = (char*)malloc((size_t)r * c + 1);
    char* row = (char*)malloc(100005);
    for (int i = 0; i < r; i++) {
        if (scanf("%100004s", row) != 1) return 0;
        memcpy(cells + (size_t)i * c, row, c);
    }
    int moves;
    int doors = stretcher_route(r, c, cells, &moves);
    if (doors < 0) printf("-1\n");
    else printf("%d %d\n", doors, moves);
    free(cells);
    free(row);
    return 0;
}
