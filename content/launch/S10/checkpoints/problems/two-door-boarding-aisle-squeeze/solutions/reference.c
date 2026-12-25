#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int key, value;
} Item;

static int by_key(const void* a, const void* b) {
    int x = ((const Item*)a)->key, y = ((const Item*)b)->key;
    return (x > y) - (x < y);
}

long long aisle_pairs(int N, int m, const char* doors, const int* times, const int* rows) {
    Item* front = (Item*)malloc(m * sizeof(Item));
    Item* rear = (Item*)malloc(m * sizeof(Item));
    int f = 0, r = 0, size = 1;
    for (int i = 0; i < m; i++) {
        int t = times[i], a = rows[i];
        if (doors[i] == 'F') {
            front[f].key = t;
            front[f++].value = t + 2 * a;
            if (t + 2 * a + 1 > size) size = t + 2 * a + 1;
        } else {
            rear[r].key = t - 2 * a + N + 1;
            rear[r++].value = t + N + 1;
        }
    }
    qsort(front, f, sizeof(Item), by_key);
    qsort(rear, r, sizeof(Item), by_key);
    int* tree = (int*)calloc(size + 1, sizeof(int));
    long long total = 0;
    int nxt = 0;
    for (int q = 0; q < r; q++) {
        while (nxt < f && front[nxt].key <= rear[q].key) {
            for (int i = front[nxt].value; i <= size; i += i & -i) tree[i]++;
            nxt++;
        }
        long long below = 0;
        int start = rear[q].value - 1 < size ? rear[q].value - 1 : size;
        for (int i = start; i > 0; i -= i & -i) below += tree[i];
        total += nxt - below;
    }
    free(front);
    free(rear);
    free(tree);
    return total;
}

int main(void) {
    int m, N;
    if (scanf("%d %d", &m, &N) != 2) return 0;
    char* doors = (char*)malloc(m);
    int* times = (int*)malloc(m * sizeof(int));
    int* rows = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf(" %c %d %d", &doors[i], &times[i], &rows[i]);
    printf("%lld\n", aisle_pairs(N, m, doors, times, rows));
    free(doors);
    free(times);
    free(rows);
    return 0;
}
