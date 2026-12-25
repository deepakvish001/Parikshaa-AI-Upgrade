#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long key; int weight; } Item;
typedef struct { Item* a; int size, room; } Heap;

/* a min heap on key */
static void push(Heap* h, long long key, int weight) {
    if (h->size == h->room) {
        h->room = h->room ? 2 * h->room : 1024;
        h->a = realloc(h->a, h->room * sizeof(Item));
    }
    int i = h->size++;
    while (i && h->a[(i - 1) / 2].key > key) {
        h->a[i] = h->a[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->a[i].key = key;
    h->a[i].weight = weight;
}

static void pop(Heap* h) {
    Item last = h->a[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {
        int c = 2 * i + 1;
        if (c + 1 < h->size && h->a[c + 1].key < h->a[c].key) c++;
        if (h->a[c].key >= last.key) break;
        h->a[i] = h->a[c];
        i = c;
    }
    h->a[i] = last;
}
/* Returns the smallest total cost. */
long long cheapest_fix(int n, int lo, int hi, int up, int down, const int* a) {
    Heap left = {0, 0, 0}, right = {0, 0, 0}; /* left stores negated keys */
    long long shift_left = 0, shift_right = 0, total = 0;
    for (int i = 0; i < n; i++) {
        long long target = a[i];
        if (i) {
            shift_left += lo;
            shift_right += hi;
        }
        int need = down;
        while (need && right.size && right.a[0].key + shift_right < target) {
            long long where = right.a[0].key + shift_right;
            int move = need < right.a[0].weight ? need : right.a[0].weight;
            total += move * (target - where);
            right.a[0].weight -= move;
            if (!right.a[0].weight) pop(&right);
            push(&left, -(where - shift_left), move);
            push(&right, target - shift_right, move);
            need -= move;
        }
        if (need) push(&left, -(target - shift_left), need);
        need = up;
        while (need && left.size && -left.a[0].key + shift_left > target) {
            long long where = -left.a[0].key + shift_left;
            int move = need < left.a[0].weight ? need : left.a[0].weight;
            total += move * (where - target);
            left.a[0].weight -= move;
            if (!left.a[0].weight) pop(&left);
            push(&right, where - shift_right, move);
            push(&left, -(target - shift_left), move);
            need -= move;
        }
        if (need) push(&right, target - shift_right, need);
    }
    free(left.a);
    free(right.a);
    return total;
}

int main(void) {
    int n, lo, hi, up, down;
    if (scanf("%d %d %d %d %d", &n, &lo, &hi, &up, &down) != 5) return 0;
    int* a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", cheapest_fix(n, lo, hi, up, down, a));
    free(a);
    return 0;
}
