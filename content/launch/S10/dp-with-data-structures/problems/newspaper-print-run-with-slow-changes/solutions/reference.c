#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key, weight;
} Item;
static void push_item(Item* heap, int* used, long long key, long long weight) {
    int i = (*used)++;
    while (i > 0 && heap[(i - 1) / 2].key < key) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].key = key;
    heap[i].weight = weight;
}
static void pop_item(Item* heap, int* used) {
    Item last = heap[--(*used)];
    int i = 0;
    while (2 * i + 1 < *used) {
        int child = 2 * i + 1;
        if (child + 1 < *used && heap[child + 1].key > heap[child].key) child++;
        if (heap[child].key <= last.key) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = last;
}
/* a, s, e are 0-based. Returns the smallest total loss. */
long long smallest_loss(int n, int up, int down, const int* a, const int* s, const int* e) {
    Item* left = (Item*)malloc((8 * n + 8) * sizeof(Item));
    Item* right = (Item*)malloc((8 * n + 8) * sizeof(Item));
    int left_used = 0, right_used = 0;
    long long shift_left = 0, shift_right = 0, loss = 0;
    for (int i = 0; i < n; i++) {
        if (i) {
            shift_left -= down;
            shift_right += up;
        }
        long long x = a[i], need = e[i];
        push_item(left, &left_used, x - shift_left, need);
        while (need) {
            long long point = left[0].key + shift_left;
            long long move = left[0].weight < need ? left[0].weight : need;
            loss += move * (point - x);
            left[0].weight -= move;
            if (!left[0].weight) pop_item(left, &left_used);
            push_item(right, &right_used, shift_right - point, move);
            need -= move;
        }
        need = s[i];
        push_item(right, &right_used, shift_right - x, need);
        while (need) {
            long long point = shift_right - right[0].key;
            long long move = right[0].weight < need ? right[0].weight : need;
            loss += move * (x - point);
            right[0].weight -= move;
            if (!right[0].weight) pop_item(right, &right_used);
            push_item(left, &left_used, point - shift_left, move);
            need -= move;
        }
    }
    free(left);
    free(right);
    return loss;
}

int main(void) {
    int n, up, down;
    if (scanf("%d %d %d", &n, &up, &down) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* s = (int*)malloc(n * sizeof(int));
    int* e = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &a[i], &s[i], &e[i]);
    printf("%lld\n", smallest_loss(n, up, down, a, s, e));
    free(a);
    free(s);
    free(e);
    return 0;
}
