#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int late, key, id;
} Batch;

static int by_order(const void* p, const void* q) {
    const Batch *x = (const Batch*)p, *y = (const Batch*)q;
    if (x->late != y->late) return x->late - y->late;
    return x->key - y->key;
}

/* Batches are 0-based in a, r, b; changes holds q 1-based numbers. Writes q answers. */
void oven_times(int n, const int* a, const int* r, const int* b, int q, const int* changes, long long* answers) {
    Batch* order = (Batch*)malloc(n * sizeof(Batch));
    int* place = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        order[i].late = a[i] > b[i];
        order[i].key = a[i] > b[i] ? -(b[i] + r[i]) : a[i] + r[i];
        order[i].id = i;
    }
    qsort(order, n, sizeof(Batch), by_order);
    for (int p = 0; p < n; p++) place[order[p].id] = p;
    int size = 1;
    while (size < n) size *= 2;
    long long* roll = (long long*)calloc(2 * size, sizeof(long long));
    long long* dry = (long long*)calloc(2 * size, sizeof(long long));
    long long* fin = (long long*)calloc(2 * size, sizeof(long long));
    for (int k = 0; k < q; k++) {
        int i = changes[k] - 1, x = size + place[i];
        if (fin[x]) {
            roll[x] = dry[x] = fin[x] = 0;
        } else {
            roll[x] = a[i];
            dry[x] = b[i];
            fin[x] = (long long)a[i] + r[i] + b[i];
        }
        for (x /= 2; x; x /= 2) {
            int left = 2 * x, right = 2 * x + 1;
            roll[x] = roll[left] + roll[right];
            dry[x] = dry[left] + dry[right];
            long long first = fin[left] + dry[right], second = roll[left] + fin[right];
            fin[x] = first > second ? first : second;
        }
        answers[k] = fin[1];
    }
    free(order);
    free(place);
    free(roll);
    free(dry);
    free(fin);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    int* changes = (int*)malloc(q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &a[i], &r[i], &b[i]);
    for (int k = 0; k < q; k++) scanf("%d", &changes[k]);
    oven_times(n, a, r, b, q, changes, answers);
    for (int k = 0; k < q; k++) printf("%lld\n", answers[k]);
    free(a);
    free(r);
    free(b);
    free(changes);
    free(answers);
    return 0;
}
