#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a min-heap of (key, weight); the left side stores negated positions */
typedef struct {
    long long* key;
    int* weight;
    int size;
} Heap;

static void push(Heap* h, long long key, int weight) {
    int i = h->size++;
    while (i > 0 && h->key[(i - 1) / 2] > key) {
        h->key[i] = h->key[(i - 1) / 2];
        h->weight[i] = h->weight[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->key[i] = key;
    h->weight[i] = weight;
}

static void pop(Heap* h) {
    long long key = h->key[--h->size];
    int weight = h->weight[h->size], i = 0;
    while (2 * i + 1 < h->size) {
        int c = 2 * i + 1;
        if (c + 1 < h->size && h->key[c + 1] < h->key[c]) c++;
        if (h->key[c] >= key) break;
        h->key[i] = h->key[c];
        h->weight[i] = h->weight[c];
        i = c;
    }
    h->key[i] = key;
    h->weight[i] = weight;
}
/* Five arrays of length n (l[0] and r[0] are not used). Return the smallest cost. */
long long cheapest_calendar(int n, const int* a, const int* p, const int* q, const int* l, const int* r) {
    Heap left, right;
    left.key = (long long*)malloc((6 * n + 5) * sizeof(long long));
    left.weight = (int*)malloc((6 * n + 5) * sizeof(int));
    right.key = (long long*)malloc((6 * n + 5) * sizeof(long long));
    right.weight = (int*)malloc((6 * n + 5) * sizeof(int));
    left.size = right.size = 0;
    long long shift_left = 0, shift_right = 0, best = 0;
    for (int i = 0; i < n; i++) {
        if (i) {
            shift_left += l[i];
            shift_right += r[i];
        }
        long long day = a[i];
        int rest = q[i];
        if (rest) push(&right, day - shift_right, rest);
        while (rest) {
            long long key = right.key[0];
            int take = rest < right.weight[0] ? rest : right.weight[0];
            long long at = key + shift_right;
            best += (long long)take * (day - at);
            push(&left, -(at - shift_left), take);
            if (right.weight[0] > take) right.weight[0] -= take;
            else pop(&right);
            rest -= take;
        }
        rest = p[i];
        if (rest) push(&left, -(day - shift_left), rest);
        while (rest) {
            long long key = left.key[0];
            int take = rest < left.weight[0] ? rest : left.weight[0];
            long long at = -key + shift_left;
            best += (long long)take * (at - day);
            push(&right, at - shift_right, take);
            if (left.weight[0] > take) left.weight[0] -= take;
            else pop(&left);
            rest -= take;
        }
    }
    free(left.key); free(left.weight); free(right.key); free(right.weight);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* v = (int*)malloc(5 * n * sizeof(int));
    int *a = v, *p = v + n, *q = v + 2 * n, *l = v + 3 * n, *r = v + 4 * n;
    for (int i = 0; i < n; i++) scanf("%d %d %d %d %d", &a[i], &p[i], &q[i], &l[i], &r[i]);
    printf("%lld\n", cheapest_calendar(n, a, p, q, l, r));
    free(v);
    return 0;
}
