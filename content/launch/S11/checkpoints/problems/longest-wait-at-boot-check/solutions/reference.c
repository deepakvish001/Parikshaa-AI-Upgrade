#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long sum, pre, suf, best; } Node;
static int by_value(const void* x, const void* y) { long long a = *(const long long*)x, b = *(const long long*)y; return (a > b) - (a < b); }
static long long larger(long long a, long long b) { return a > b ? a : b; }
/* t[i] and k[i] describe change i. Write the q answers into answers. */
void longest_waits(int q, const long long* t, const long long* k, long long* answers) {
    long long* minutes = (long long*)malloc(sizeof(long long) * q);
    memcpy(minutes, t, sizeof(long long) * q);
    qsort(minutes, q, sizeof(long long), by_value);
    int used = 0;
    for (int i = 0; i < q; i++) {
        if (used == 0 || minutes[used - 1] != minutes[i]) minutes[used++] = minutes[i];
    }
    int half = 1;
    while (half < used) half *= 2;
    long long* gap = (long long*)calloc(half, sizeof(long long));
    long long* arrivals = (long long*)calloc(half, sizeof(long long));
    Node* tree = (Node*)calloc(2 * half, sizeof(Node));
    long long last = 0;
    for (int i = 0; i < used; i++) {
        gap[i] = minutes[i] - last - 1;
        last = minutes[i];
        tree[half + i].sum = -1 - gap[i];
    }
    for (int v = half - 1; v > 0; v--) tree[v].sum = tree[2 * v].sum + tree[2 * v + 1].sum;
    for (int step = 0; step < q; step++) {
        int low = 0, high = used - 1;
        while (low < high) {
            int mid = (low + high) / 2;
            if (minutes[mid] < t[step]) low = mid + 1;
            else high = mid;
        }
        arrivals[low] += k[step];
        long long own = arrivals[low] - 1;
        Node leaf = {own - gap[low], larger(0, own - gap[low]), larger(0, own), larger(0, own)};
        tree[half + low] = leaf;
        for (int v = (half + low) / 2; v > 0; v /= 2) {
            Node a = tree[2 * v], b = tree[2 * v + 1];
            tree[v].sum = a.sum + b.sum;
            tree[v].pre = larger(a.pre, a.sum + b.pre);
            tree[v].suf = larger(b.suf, b.sum + a.suf);
            tree[v].best = larger(larger(a.best, b.best), a.suf + b.pre);
        }
        answers[step] = tree[1].best;
    }
    free(minutes);
    free(gap);
    free(arrivals);
    free(tree);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    long long* t = (long long*)malloc(sizeof(long long) * q);
    long long* k = (long long*)malloc(sizeof(long long) * q);
    long long* answers = (long long*)malloc(sizeof(long long) * q);
    for (int i = 0; i < q; i++) scanf("%lld %lld", &t[i], &k[i]);
    longest_waits(q, t, k, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    free(t);
    free(k);
    free(answers);
    return 0;
}
