#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long a, b; int id; } Item;

static int by_pair(const void* x, const void* y) {
    const Item* u = x;
    const Item* v = y;
    if (u->a != v->a) return (u->a > v->a) - (u->a < v->a);
    return (u->b > v->b) - (u->b < v->b);
}

static int by_int(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

static long long *slopes, *bases, now, value;
static int *first, *length, *pointer;

static void visit(int node) {
    int at = first[node], k = pointer[node];
    long long cost = slopes[at + k] * now + bases[at + k];
    while (k + 1 < length[node]) {
        long long later = slopes[at + k + 1] * now + bases[at + k + 1];
        if (later > cost) break;
        cost = later;
        k++;
    }
    pointer[node] = k;
    if (value < 0 || cost < value) value = cost;
}

/* Writes the answer of farmer j into out[j]. His list is banned[start[j]] .. banned[start[j+1]-1]. */
void cheapest_allowed(int n, int q, const long long* fee, const long long* rate, const long long* h,
                      const int* start, int* banned, long long* out) {
    int* room = calloc(2 * n, sizeof *room);
    for (int i = 0; i < n; i++)
        for (int node = i + n; node > 0; node >>= 1) room[node]++;
    first = calloc(2 * n, sizeof *first);
    length = calloc(2 * n, sizeof *length);
    pointer = calloc(2 * n, sizeof *pointer);
    int total = 0;
    for (int node = 1; node < 2 * n; node++) {
        first[node] = total;
        total += room[node];
    }
    slopes = malloc(total * sizeof *slopes);
    bases = malloc(total * sizeof *bases);
    Item* order = malloc(n * sizeof *order);
    for (int i = 0; i < n; i++) {
        order[i].a = -rate[i];
        order[i].b = fee[i];
        order[i].id = i;
    }
    qsort(order, n, sizeof *order, by_pair);
    for (int o = 0; o < n; o++) {
        int i = order[o].id;
        long long m = rate[i], b = fee[i];
        for (int node = i + n; node > 0; node >>= 1) {
            int at = first[node], size = length[node];
            if (size > 0 && slopes[at + size - 1] == m) continue;
            while (size > 1) {
                long long m1 = slopes[at + size - 2], b1 = bases[at + size - 2];
                long long m2 = slopes[at + size - 1], b2 = bases[at + size - 1];
                if ((b - b1) * (m1 - m2) > (b2 - b1) * (m1 - m)) break;
                size--;
            }
            slopes[at + size] = m;
            bases[at + size] = b;
            length[node] = size + 1;
        }
    }
    Item* farmers = malloc(q * sizeof *farmers);
    for (int j = 0; j < q; j++) {
        farmers[j].a = h[j];
        farmers[j].b = j;
        farmers[j].id = j;
    }
    qsort(farmers, q, sizeof *farmers, by_pair);
    for (int f = 0; f < q; f++) {
        int j = farmers[f].id;
        now = h[j];
        value = -1;
        qsort(banned + start[j], start[j + 1] - start[j], sizeof *banned, by_int);
        int left = 0;
        for (int g = start[j]; g <= start[j + 1]; g++) {
            int stop = g < start[j + 1] ? banned[g] : n + 1;
            for (int lo = left + n, hi = stop - 1 + n; lo < hi; lo >>= 1, hi >>= 1) {
                if (lo & 1) visit(lo++);
                if (hi & 1) visit(--hi);
            }
            left = stop;
        }
        out[j] = value;
    }
    free(room); free(first); free(length); free(pointer); free(slopes); free(bases); free(order); free(farmers);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* fee = malloc(n * sizeof *fee);
    long long* rate = malloc(n * sizeof *rate);
    long long* h = malloc(q * sizeof *h);
    long long* out = malloc(q * sizeof *out);
    int* start = malloc((q + 1) * sizeof *start);
    int* banned = malloc(100000 * sizeof *banned);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &fee[i], &rate[i]);
    start[0] = 0;
    for (int j = 0; j < q; j++) {
        int c;
        scanf("%lld %d", &h[j], &c);
        for (int k = 0; k < c; k++) scanf("%d", &banned[start[j] + k]);
        start[j + 1] = start[j] + c;
    }
    cheapest_allowed(n, q, fee, rate, h, start, banned, out);
    for (int j = 0; j < q; j++) printf("%lld ", out[j]);
    printf("\n");
    return 0;
}
