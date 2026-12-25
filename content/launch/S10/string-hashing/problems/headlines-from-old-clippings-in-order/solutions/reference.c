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
static u64 *value, *pw;
static const char* text;
static const int *off, *left_, *right_;
static int same(int x, int y, int len) {
    u64 a = (value[x + len] + MODP - mulmod(value[x], pw[len])) % MODP;
    u64 b = (value[y + len] + MODP - mulmod(value[y], pw[len])) % MODP;
    return a == b;
}
static int compare(const void* pa, const void* pb) {
    int a = *(const int*)pa - 1, b = *(const int*)pb - 1;
    int i = off[a], j = off[b], ie = off[a + 1], je = off[b + 1];
    int x = left_[i] - 1, xe = right_[i], y = left_[j] - 1, ye = right_[j];
    while (1) {
        int len = xe - x < ye - y ? xe - x : ye - y;
        if (!same(x, y, len)) {
            int lo = 0, hi = len - 1;
            while (lo < hi) {
                int mid = (lo + hi + 1) / 2;
                if (same(x, y, mid)) lo = mid;
                else hi = mid - 1;
            }
            return text[x + lo] < text[y + lo] ? -1 : 1;
        }
        x += len;
        y += len;
        if (x == xe && ++i < ie) x = left_[i] - 1, xe = right_[i];
        if (y == ye && ++j < je) y = left_[j] - 1, ye = right_[j];
        if (i == ie || j == je) break;
    }
    if (i == ie && j == je) return a - b;
    return i == ie ? -1 : 1;
}

/* Headline i has the clippings (l[k], r[k]) for offset[i] <= k < offset[i + 1]. Fill order with h numbers. */
void sort_headlines(const char* page, int h, const int* offset, const int* l, const int* r, int* order) {
    int n = (int)strlen(page);
    u64 base = ((u64)time(NULL) * 1000003ULL + (u64)(size_t)&n) % (MODP - 1000) + 500;
    value = (u64*)malloc((n + 1) * sizeof(u64));
    pw = (u64*)malloc((n + 1) * sizeof(u64));
    value[0] = 0;
    pw[0] = 1;
    for (int i = 0; i < n; i++) {
        value[i + 1] = (mulmod(value[i], base) + (u64)page[i]) % MODP;
        pw[i + 1] = mulmod(pw[i], base);
    }
    text = page;
    off = offset;
    left_ = l;
    right_ = r;
    for (int i = 0; i < h; i++) order[i] = i + 1;
    qsort(order, h, sizeof(int), compare);
    free(value);
    free(pw);
}

int main(void) {
    int n, h;
    static char page[100005];
    static int offset[10005], l[50005], r[50005], order[10005];
    if (scanf("%d %d %100004s", &n, &h, page) != 3) return 0;
    for (int i = 0; i < h; i++) {
        int t;
        scanf("%d", &t);
        offset[i + 1] = offset[i] + t;
        for (int k = offset[i]; k < offset[i + 1]; k++) scanf("%d %d", &l[k], &r[k]);
    }
    sort_headlines(page, h, offset, l, r, order);
    for (int i = 0; i < h; i++) printf("%d ", order[i]);
    printf("\n");
    return 0;
}
