#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long a, b, size;
    int born, speed, wall_left, wall_right, alive;
} Block;

typedef struct {
    long long when;
    int slot, born;
} Death;

typedef struct {
    long long key;
    int raid;
} Name;

static int by_name(const void* p, const void* q) {
    const Name *x = p, *y = q;
    if (x->key != y->key) return x->key < y->key ? -1 : 1;
    return x->raid - y->raid;
}

static void add(int* tree, int m, int at, int d) {
    for (; at <= m; at += at & -at) tree[at] += d;
}

static int below(const int* tree, int at) {
    int s = 0;
    for (; at > 0; at -= at & -at) s += tree[at];
    return s;
}

/* slot (1-based) of the k-th live block, or m + 1 when there are fewer */
static int kth(const int* tree, int m, int k) {
    int at = 0, step = 1;
    while (step * 2 <= m) step *= 2;
    for (; step > 0; step /= 2)
        if (at + step <= m && tree[at + step] < k) {
            at += step;
            k -= tree[at];
        }
    return at + 1;
}

/* Raid i happens at minute t[i] on cells l[i]..r[i]. Writes the q counts. */
void hiding_places(int w, int q, const int* t, const int* l, const int* r, long long* answer) {
    /* TODO: your code here */
    for (int i = 0; i < q; i++) answer[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
