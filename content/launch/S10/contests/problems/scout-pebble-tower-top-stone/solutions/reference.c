#include <stdint.h>
#define WORDS 1600
static uint64_t level_bits[18][WORDS];
static char needed[1 << 17];
static int head[1 << 17];
static int *link_, *start_of;
static char* result;

static void walk(int d, int depth) {
    const uint64_t* cur = level_bits[depth];
    for (int i = head[d]; i >= 0; i = link_[i]) {
        int s = start_of[i];
        result[i] = (cur[s >> 6] >> (s & 63)) & 1 ? '1' : '0';
    }
    int k = 0;
    while ((1 << k) <= d) k++;
    for (; k < 17; k++) {
        int child = d | (1 << k);
        if (!needed[child]) continue;
        uint64_t* next = level_bits[depth + 1];
        int step = 1 << k, w = step >> 6, b = step & 63;
        for (int x = 0; x < WORDS; x++) {
            uint64_t low = x + w < WORDS ? cur[x + w] : 0;
            uint64_t high = x + w + 1 < WORDS ? cur[x + w + 1] : 0;
            uint64_t moved = b ? (low >> b) | (high << (64 - b)) : low;
            next[x] = cur[x] ^ moved;
        }
        walk(child, depth + 1);
    }
}
/* part i is l[i]..r[i]. Write one colour per part into out, then a closing zero. */
void top_stones(int n, const char* row, int q, const int* l, const int* r, char* out) {
    link_ = (int*)malloc(q * sizeof(int));
    start_of = (int*)malloc(q * sizeof(int));
    result = out;
    memset(head, -1, sizeof head);
    for (int i = 0; i < q; i++) {
        int d = r[i] - l[i];
        start_of[i] = l[i] - 1;
        link_[i] = head[d];
        head[d] = i;
        while (d > 0 && !needed[d]) {
            needed[d] = 1;
            d ^= 1 << (31 - __builtin_clz(d));
        }
    }
    for (int s = 0; s < n; s++)
        if (row[s] == '1') level_bits[0][s >> 6] |= 1ULL << (s & 63);
    walk(0, 0);
    out[q] = 0;
}

int main(void) {
    int n, q;
    static char row[100005];
    if (scanf("%d %d %s", &n, &q, row) != 3) return 0;
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    char* out = (char*)malloc(q + 1);
    for (int i = 0; i < q; i++) scanf("%d %d", &l[i], &r[i]);
    top_stones(n, row, q, l, r, out);
    puts(out);
    return 0;
}
