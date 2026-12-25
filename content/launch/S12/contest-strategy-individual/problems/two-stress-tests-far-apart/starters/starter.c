#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size;
static int tree[1 << 18], lazy[1 << 18];

static void add_from(int left, int d) {
    int v = size + left;
    tree[v] += d;
    while (v > 1) {
        if (!(v & 1)) {
            tree[v + 1] += d;
            lazy[v + 1] += d;
        }
        v /= 2;
        tree[v] = (tree[2 * v] > tree[2 * v + 1] ? tree[2 * v] : tree[2 * v + 1]) + lazy[v];
    }
}

int most_broken(int total, int gap, int n, const int* a, const int* b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
