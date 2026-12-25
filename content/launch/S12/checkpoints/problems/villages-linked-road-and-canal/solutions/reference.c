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
    for (int s = 0; s < 2; s++)
        for (int v = 0; v <= n; v++) {
            label[s][v] = v;
            tail[s][v] = v;
            sz[s][v] = 1;
        }
    long long base = n + 1, total = 0;
    for (int v = 1; v <= n; v++) *slot(v * base + v) = 1;
    for (int i = 0; i < q; i++) {
        int side = links[3 * i] - 1;
        int a = label[side][links[3 * i + 1]], b = label[side][links[3 * i + 2]];
        if (a != b) {
            if (sz[side][a] < sz[side][b]) {
                int t = a;
                a = b;
                b = t;
            }
            for (int x = b; x != 0; x = nxt[side][x]) {
                total -= --*slot(label[0][x] * base + label[1][x]);
                label[side][x] = a;
                total += (*slot(label[0][x] * base + label[1][x]))++;
            }
            nxt[side][tail[side][a]] = b;
            tail[side][a] = tail[side][b];
            sz[side][a] += sz[side][b];
        }
        out[i] = total;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* links = (int*)malloc(3 * q * sizeof(int));
    long long* out = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &links[i]);
    linked_pairs(n, q, links, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    free(links);
    free(out);
    return 0;
}
