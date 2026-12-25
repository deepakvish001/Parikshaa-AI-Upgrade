#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key, weight;
} Point;

static void push(Point* heap, int* size, long long key, long long weight) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2].key < key) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].key = key;
    heap[i].weight = weight;
}

static void pop(Point* heap, int* size) {
    Point last = heap[--(*size)];
    int i = 0;
    for (;;) {
        int child = 2 * i + 1;
        if (child >= *size) break;
        if (child + 1 < *size && heap[child + 1].key > heap[child].key) child++;
        if (heap[child].key <= last.key) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = last;
}

/* t, p, q have n items; a[i] and b[i] are the window between lock i + 1 and lock i + 2. Returns the least cost. */
long long least_cost(int n, const int* t, const int* p, const int* q, const int* a, const int* b) {
    Point* left = (Point*)malloc((size_t)(n + 1) * 210 * sizeof(Point));
    Point* right = (Point*)malloc((size_t)(n + 1) * 210 * sizeof(Point));
    int nl = 0, nr = 0;  /* max-heaps: the right one keeps its keys negated */
    long long shift_left = 0, shift_right = 0, best = 0;
    for (int i = 0; i < n; i++) {
        if (i) {
            shift_left += a[i - 1];
            shift_right += b[i - 1];
        }
        long long x = t[i], need = q[i], moved = 0;
        while (need && nl && left[0].key + shift_left > x) {
            long long at = left[0].key + shift_left, take = need < left[0].weight ? need : left[0].weight;
            if (take == left[0].weight) pop(left, &nl);
            else left[0].weight -= take;
            best += take * (at - x);
            push(right, &nr, -(at - shift_right), take);
            need -= take;
            moved += take;
        }
        if (moved) push(left, &nl, x - shift_left, moved);
        if (need) push(right, &nr, -(x - shift_right), need);
        need = p[i];
        moved = 0;
        while (need && nr && -right[0].key + shift_right < x) {
            long long at = -right[0].key + shift_right, take = need < right[0].weight ? need : right[0].weight;
            if (take == right[0].weight) pop(right, &nr);
            else right[0].weight -= take;
            best += take * (x - at);
            push(left, &nl, at - shift_left, take);
            need -= take;
            moved += take;
        }
        if (moved) push(right, &nr, -(x - shift_right), moved);
        if (need) push(left, &nl, x - shift_left, need);
    }
    free(left);
    free(right);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* p = (int*)malloc(n * sizeof(int));
    int* q = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &t[i], &p[i], &q[i]);
    for (int i = 0; i + 1 < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", least_cost(n, t, p, q, a, b));
    return 0;
}
