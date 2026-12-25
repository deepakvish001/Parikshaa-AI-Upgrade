#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;
static const u64 MD = (1ULL << 61) - 1;
static u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MD) + (u64)(r >> 61);
    return x >= MD ? x - MD : x;
}
#define SLOTS (1 << 19)
static u64 keys_hash[SLOTS];
static int keys_len[SLOTS];
static long long keys_count[SLOTS];
static int slot_of(int len, u64 h) {
    u64 at = (h * 0x9E3779B97F4A7C15ULL + len) >> 45;
    while (keys_len[at] && (keys_len[at] != len || keys_hash[at] != h)) at = (at + 1) & (SLOTS - 1);
    return (int)at;
}

/* Returns the number of ordered pairs of different strips that work. */
long long count_pairs(const char* ring, int n, char** strips) {
    const u64 base = 131542;
    int size = strlen(ring);
    int* fail = (int*)calloc(size, sizeof(int));
    for (int i = 1, k = 0; i < size; i++) {
        while (k && ring[i] != ring[k]) k = fail[k - 1];
        if (ring[i] == ring[k]) k++;
        fail[i] = k;
    }
    int period = size - fail[size - 1];
    if (size % period) period = size;
    char* has = (char*)calloc(200005, 1);
    for (int i = 0; i < n; i++) {
        u64 h = 0;
        int len = strlen(strips[i]);
        for (int j = 0; j < len; j++) h = (mulmod(h, base) + strips[i][j]) % MD;
        int at = slot_of(len, h);
        keys_len[at] = len;
        keys_hash[at] = h;
        keys_count[at]++;
        has[len] = 1;
    }
    int* useful = (int*)calloc(size, sizeof(int));
    int used = 0;
    for (int l = 1; l < size; l++)
        if (has[l] && has[size - l]) useful[used++] = l;
    u64* prefix = (u64*)calloc(2 * size + 1, sizeof(u64));
    u64* power = (u64*)calloc(2 * size + 1, sizeof(u64));
    power[0] = 1;
    for (int i = 0; i < 2 * size; i++) {
        prefix[i + 1] = (mulmod(prefix[i], base) + ring[i % size]) % MD;
        power[i + 1] = mulmod(power[i], base);
    }
    long long total = 0;
    for (int turn = 0; turn < period; turn++) {
        for (int u = 0; u < used; u++) {
            int l = useful[u];
            u64 left = (prefix[turn + l] + MD - mulmod(prefix[turn], power[l])) % MD;
            u64 right = (prefix[turn + size] + MD - mulmod(prefix[turn + l], power[size - l])) % MD;
            long long a = keys_count[slot_of(l, left)];
            total += a * keys_count[slot_of(size - l, right)];
            if (l == size - l && left == right) total -= a;
        }
    }
    free(fail);
    free(has);
    free(useful);
    free(prefix);
    free(power);
    return total;
}

int main(void) {
    static char ring[100005], word[200005];
    int n;
    if (scanf("%100004s %d", ring, &n) != 2) return 0;
    char** strips = (char**)calloc(n, sizeof(char*));
    for (int i = 0; i < n; i++) {
        scanf("%200004s", word);
        strips[i] = (char*)malloc(strlen(word) + 1);
        strcpy(strips[i], word);
    }
    printf("%lld\n", count_pairs(ring, n, strips));
    return 0;
}
