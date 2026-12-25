#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *walk, walk_size, bad;

static int low(int x) { return x & -x; }

/* every pattern over the levers in free_bits, from a to b (different parity) */
static void full(int a, int b, int free_bits) {
    int d = low(a ^ b), rest = free_bits ^ d;
    if (rest == 0) {
        walk[walk_size++] = a;
        walk[walk_size++] = b;
        return;
    }
    int c = a ^ low(rest);
    full(a, c, rest);
    full(c ^ d, b, rest);
}

/* the same without the bad pattern; a and b have the other parity */
static void skip(int a, int b, int free_bits) {
    int d = low(a ^ b), rest = free_bits ^ d;
    int one = low(rest), two = low(rest ^ one), c;
    if (two == 0) {
        walk[walk_size++] = a;
        walk[walk_size++] = a ^ b ^ bad;
        walk[walk_size++] = b;
        return;
    }
    if (((a ^ bad) & d) == 0) {
        c = a ^ one ^ two;
        skip(a, c, rest);
        full(c ^ d, b, rest);
    } else {
        c = a ^ one;
        if (c == (b ^ d)) c = a ^ two;
        full(a, c, rest);
        skip(c ^ d, b, rest);
    }
}

/* Writes the patterns to order (room for 2^n) and returns how many, or 0 if there is no such test. */
int lever_walk(int n, int a, int b, int f, int* order) {
    int odd = __builtin_popcount(f) % 2;
    if (__builtin_popcount(a) % 2 == odd || __builtin_popcount(b) % 2 == odd) return 0;
    walk = order;
    walk_size = 0;
    bad = f;
    skip(a, b, (1 << n) - 1);
    return walk_size;
}

int main(void) {
    int n, a, b, f;
    if (scanf("%d %d %d %d", &n, &a, &b, &f) != 4) return 0;
    int* order = (int*)malloc((1 << n) * sizeof(int));
    int size = lever_walk(n, a, b, f, order);
    if (size == 0) printf("-1");
    for (int i = 0; i < size; i++) printf("%d%c", order[i], i + 1 < size ? ' ' : '\n');
    if (size == 0) printf("\n");
    free(order);
    return 0;
}
