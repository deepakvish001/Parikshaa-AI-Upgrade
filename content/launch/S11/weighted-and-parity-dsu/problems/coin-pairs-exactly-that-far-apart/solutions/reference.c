#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 21)
static int owner_[SLOTS], many_[SLOTS];
static long long key_[SLOTS];
static int group_[100001], next_[100001], last_[100001], size_[100001], seen_[100001];
static long long value_[100001];
/* the slot of (root, key), or the empty slot where it would go */
static int slot_of(int root, long long key) {
    unsigned long long h = ((unsigned long long)key * 0x9E3779B97F4A7C15ULL) ^ ((unsigned long long)root * 0xC2B2AE3D27D4EB4FULL);
    h ^= h >> 29;
    h *= 0xBF58476D1CE4E5B9ULL;
    int at = (int)((h >> 40) & (SLOTS - 1));
    while (owner_[at] && (owner_[at] != root || key_[at] != key)) at = (at + 1) & (SLOTS - 1);
    return at;
}
static void add_key(int root, long long key) {
    int at = slot_of(root, key);
    owner_[at] = root;
    key_[at] = key;
    many_[at]++;
}
static long long count_key(int root, long long key) {
    int at = slot_of(root, key);
    return owner_[at] ? many_[at] : 0;
}
/* notes holds q rows a, b, d. Write one number per note into out. */
void pair_counts(int n, long long t, int q, const int* notes, long long* out) {
    for (int i = 0; i <= n; i++) {
        group_[i] = last_[i] = i;
        next_[i] = 0;
        size_[i] = 1;
        value_[i] = 0;
    }
    long long pairs = 0;
    for (int step = 0; step < q; step++) {
        int a = notes[3 * step], b = notes[3 * step + 1];
        int ra = group_[a], rb = group_[b];
        if (ra != rb) {
            if (!seen_[ra]) { seen_[ra] = 1; add_key(ra, 0); }
            if (!seen_[rb]) { seen_[rb] = 1; add_key(rb, 0); }
            long long shift = value_[a] + notes[3 * step + 2] - value_[b];
            if (size_[ra] < size_[rb]) { int s = ra; ra = rb; rb = s; shift = -shift; }
            for (int coin = rb; coin; coin = next_[coin]) {
                long long v = value_[coin] + shift;
                pairs += count_key(ra, v + t);
                if (t) pairs += count_key(ra, v - t);
            }
            for (int coin = rb; coin; coin = next_[coin]) {
                group_[coin] = ra;
                value_[coin] += shift;
                add_key(ra, value_[coin]);
            }
            next_[last_[ra]] = rb;
            last_[ra] = last_[rb];
            size_[ra] += size_[rb];
        }
        out[step] = pairs;
    }
}

int main(void) {
    int n, q;
    long long t;
    if (scanf("%d %d %lld", &n, &q, &t) != 3) return 0;
    int* notes = (int*)calloc((size_t)q * 3, sizeof(int));
    for (int i = 0; i < 3 * q; i++)
        if (scanf("%d", &notes[i]) != 1) return 0;
    long long* out = (long long*)calloc(q, sizeof(long long));
    pair_counts(n, t, q, notes, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    free(notes);
    free(out);
    return 0;
}
