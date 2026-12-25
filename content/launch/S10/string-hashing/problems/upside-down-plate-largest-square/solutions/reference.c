#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

typedef unsigned long long u64;
#define MODP ((1ULL << 61) - 1)
static u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MODP) + (u64)(r >> 61);
    return x >= MODP ? x - MODP : x;
}
static u64 pa[305], pd[305], here[305][305], turned[305][305], seen[90005];
static int R, C;
static u64 block(u64 t[305][305], int i, int j, int k) {
    u64 plus = (t[i + k][j + k] + mulmod(t[i][j], mulmod(pa[k], pd[k]))) % MODP;
    u64 minus = (mulmod(t[i + k][j], pa[k]) + mulmod(t[i][j + k], pd[k])) % MODP;
    return (plus + MODP - minus) % MODP;
}
static int order(const void* a, const void* b) {
    u64 x = *(const u64*)a, y = *(const u64*)b;
    return x < y ? -1 : x > y;
}
static int first(int k, int* row, int* col) {
    int count_ = 0;
    for (int i = 0; i + k <= R; i++)
        for (int j = 0; j + k <= C; j++) seen[count_++] = block(turned, i, j, k);
    qsort(seen, count_, sizeof(u64), order);
    for (int i = 0; i + k <= R; i++)
        for (int j = 0; j + k <= C; j++) {
            u64 h = block(here, i, j, k);
            if (bsearch(&h, seen, count_, sizeof(u64), order)) {
                *row = i + 1;
                *col = j + 1;
                return 1;
            }
        }
    return 0;
}

/* Return k and write the row and column of the first hidden block of side k. */
int upside_square(int r, int c, char** page, int* row, int* col) {
    u64 seed = (u64)time(NULL) * 1000003ULL + (u64)(size_t)&r;
    u64 across = seed % (MODP - 1000) + 500, down = mulmod(across, across + 12345) % (MODP - 1000) + 500;
    R = r;
    C = c;
    int side = r < c ? r : c;
    pa[0] = pd[0] = 1;
    for (int i = 0; i < side; i++) {
        pa[i + 1] = mulmod(pa[i], across);
        pd[i + 1] = mulmod(pd[i], down);
    }
    for (int i = 0; i < r; i++) {
        u64 run = 0, back = 0;
        for (int j = 0; j < c; j++) {
            run = (mulmod(run, across) + (u64)page[i][j]) % MODP;
            here[i + 1][j + 1] = (mulmod(here[i][j + 1], down) + run) % MODP;
            back = (mulmod(back, across) + (u64)page[r - 1 - i][c - 1 - j]) % MODP;
            turned[i + 1][j + 1] = (mulmod(turned[i][j + 1], down) + back) % MODP;
        }
    }
    int lo = 1, hi = side;
    first(1, row, col);
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (first(mid, row, col)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    char** page = (char**)malloc(r * sizeof(char*));
    for (int i = 0; i < r; i++) {
        page[i] = (char*)malloc(c + 1);
        scanf("%s", page[i]);
    }
    int row, col;
    int k = upside_square(r, c, page, &row, &col);
    printf("%d %d %d\n", k, row, col);
    return 0;
}
