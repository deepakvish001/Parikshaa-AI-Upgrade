#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 22)
static long long keys[SLOTS];
static int vals[SLOTS];
static int label[2][50005], nxt[2][50005], tail[2][50005], sz[2][50005];

static int* slot(long long key) {
    unsigned int i = (unsigned int)(((unsigned long long)key * 0x9E3779B97F4A7C15ULL) >> 42);
    while (keys[i] != 0 && keys[i] != key) i = (i + 1) & (SLOTS - 1);
    keys[i] = key;
    return &vals[i];
}

/* links has 3 numbers a day: t, u, v. Writes the number of twin pairs after each day into out. */
void linked_pairs(int n, int q, const int* links, long long* out) {
    /* TODO: your code here */
    for (int i = 0; i < q; i++) out[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
