#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int value;
    int place;
} Item;

static int lo_place = 0;

static void push_item(Item* heap, int* len, Item e) {
    int i = (*len)++;
    while (i > 0 && heap[(i - 1) / 2].value < e.value) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = e;
}

static Item pop_item(Item* heap, int* len) {
    Item top = heap[0];
    Item last = heap[--(*len)];
    int i = 0;
    while (2 * i + 1 < *len) {
        int c = 2 * i + 1;
        if (c + 1 < *len && heap[c + 1].value > heap[c].value) c++;
        if (heap[c].value <= last.value) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}

static void two(Item* heap, int* len, int* first, int* second) {
    while (heap[0].place < lo_place) pop_item(heap, len);
    Item best = pop_item(heap, len);
    while (heap[0].place < lo_place) pop_item(heap, len);
    *first = best.value;
    *second = heap[0].value;
    push_item(heap, len, best);
}

/* return the number of runs that are safe after striking at most one reading */
long long safe_runs(int n, int D, const int* temp) {
    Item* high = (Item*)malloc(n * sizeof(Item));
    Item* low = (Item*)malloc(n * sizeof(Item));
    int h = 0, l = 0;
    long long count = 0;
    for (int right = 0; right < n; right++) {
        Item up = {temp[right], right}, down = {-temp[right], right};
        push_item(high, &h, up);
        push_item(low, &l, down);
        while (right - lo_place + 1 > 2) {
            int a, b, c, d;
            two(high, &h, &a, &b);
            two(low, &l, &c, &d);
            if (b + c <= D || a + d <= D) break;
            lo_place++;
        }
        count += right - lo_place + 1;
    }
    free(high);
    free(low);
    return count;
}

int main(void) {
    int n, D;
    if (scanf("%d %d", &n, &D) != 2) return 0;
    int* temp = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &temp[i]);
    printf("%lld\n", safe_runs(n, D, temp));
    return 0;
}
