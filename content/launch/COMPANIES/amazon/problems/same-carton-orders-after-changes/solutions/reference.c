#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int item, qty;
} Line;
typedef struct {
    Line* key;
    int len, number;
} Carton;
static int by_item(const void* a, const void* b) {
    int x = ((const Line*)a)->item, y = ((const Line*)b)->item;
    return (x > y) - (x < y);
}
static int same_shape(const Carton* a, const Carton* b) {
    if (a->len != b->len) return a->len < b->len ? -1 : 1;
    for (int i = 0; i < a->len; i++) {
        if (a->key[i].item != b->key[i].item) return a->key[i].item < b->key[i].item ? -1 : 1;
        if (a->key[i].qty != b->key[i].qty) return a->key[i].qty < b->key[i].qty ? -1 : 1;
    }
    return 0;
}
static int by_carton(const void* a, const void* b) {
    int c = same_shape(a, b);
    return c ? c : ((const Carton*)a)->number - ((const Carton*)b)->number;
}
/* Order i owns item[start[i] .. start[i+1]-1] and qty[..]. Write cartons, biggest, first order into out. */
void packing_summary(int n, const int* start, const int* item, const int* qty, int* out) {
    Line* pool = (Line*)malloc(sizeof(Line) * (start[n] + 1));
    Carton* cartons = (Carton*)malloc(sizeof(Carton) * n);
    int used = 0, m = 0;
    for (int i = 0; i < n; i++) {
        int s = start[i + 1] - start[i], len = 0;
        Line* key = pool + used;
        for (int j = 0; j < s; j++) {
            key[j].item = item[start[i] + j];
            key[j].qty = qty[start[i] + j];
        }
        qsort(key, s, sizeof(Line), by_item);
        for (int a = 0, b = 0; a < s; a = b) {
            int id = key[a].item, total = 0;
            while (b < s && key[b].item == id) total += key[b++].qty;
            if (total > 0) {
                key[len].item = id;
                key[len++].qty = total;
            }
        }
        if (len == 0) continue;
        cartons[m].key = key;
        cartons[m].len = len;
        cartons[m++].number = i + 1;
        used += len;
    }
    qsort(cartons, m, sizeof(Carton), by_carton);
    int kinds = 0, biggest = 0, first = 0;
    for (int a = 0, b = 0; a < m; a = b) {
        while (b < m && same_shape(&cartons[a], &cartons[b]) == 0) b++;
        kinds++;
        if (b - a > biggest || (b - a == biggest && cartons[a].number < first)) {
            biggest = b - a;
            first = cartons[a].number;
        }
    }
    out[0] = kinds;
    out[1] = biggest;
    out[2] = first;
    free(pool);
    free(cartons);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* start = (int*)calloc(n + 1, sizeof(int));
    int* item = (int*)malloc(sizeof(int) * 40001);
    int* qty = (int*)malloc(sizeof(int) * 40001);
    for (int i = 0; i < n; i++) {
        int s;
        scanf("%d", &s);
        start[i + 1] = start[i] + s;
        for (int j = start[i]; j < start[i + 1]; j++) scanf("%d %d", &item[j], &qty[j]);
    }
    int out[3];
    packing_summary(n, start, item, qty, out);
    printf("%d %d %d\n", out[0], out[1], out[2]);
    return 0;
}
