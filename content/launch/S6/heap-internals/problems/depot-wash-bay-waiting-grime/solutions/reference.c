#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int key; int bus; } Item;
static int before(Item a, Item b) { return a.key != b.key ? a.key < b.key : a.bus < b.bus; }
/* Writes into washed the bus taken at every event with g = 0 (0 if none waits) and returns how many. */
int wash_order(const int* t, const int* g, int q, int* washed) {
    Item* heap = (Item*)malloc(q * sizeof(Item));
    int size = 0, buses = 0, answers = 0;
    for (int e = 0; e < q; e++) {
        if (g[e] > 0) {
            Item item = {t[e] - g[e], ++buses};
            int i = size++;
            while (i > 0 && before(item, heap[(i - 1) / 2])) {
                heap[i] = heap[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            heap[i] = item;
        } else if (size > 0) {
            washed[answers++] = heap[0].bus;
            Item last = heap[--size];
            int i = 0;
            while (2 * i + 1 < size) {
                int c = 2 * i + 1;
                if (c + 1 < size && before(heap[c + 1], heap[c])) c++;
                if (!before(heap[c], last)) break;
                heap[i] = heap[c];
                i = c;
            }
            heap[i] = last;
        } else {
            washed[answers++] = 0;
        }
    }
    free(heap);
    return answers;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* t = (int*)malloc(q * sizeof(int));
    int* g = (int*)malloc(q * sizeof(int));
    int* washed = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &t[i], &g[i]);
    int answers = wash_order(t, g, q, washed);
    for (int i = 0; i < answers; i++) printf("%d ", washed[i]);
    printf("\n");
    free(t);
    free(g);
    free(washed);
    return 0;
}
