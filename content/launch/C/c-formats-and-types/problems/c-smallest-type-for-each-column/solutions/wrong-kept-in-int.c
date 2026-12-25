#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>

struct type { const char *name; int64_t low, high; size_t size; };

static const struct type types[] = {
    {"u8", 0, UINT8_MAX, sizeof(uint8_t)},
    {"i8", INT8_MIN, INT8_MAX, sizeof(int8_t)},
    {"u16", 0, UINT16_MAX, sizeof(uint16_t)},
    {"i16", INT16_MIN, INT16_MAX, sizeof(int16_t)},
    {"u32", 0, UINT32_MAX, sizeof(uint32_t)},
    {"i32", INT32_MIN, INT32_MAX, sizeof(int32_t)},
    {"i64", INT64_MIN, INT64_MAX, sizeof(int64_t)},
};

int pick_type(const int64_t *v, int k) {
    int small = (int)v[0], big = (int)v[0];
    for (int i = 1; i < k; i++) {
        if (v[i] < small) small = v[i];
        if (v[i] > big) big = v[i];
    }
    int count = (int)(sizeof types / sizeof types[0]);
    for (int t = 0; t < count; t++)
        if (types[t].low <= small && big <= types[t].high) return t;
    return count - 1;
}

static int64_t column[20005];

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    uint64_t total = 0;
    while (m-- > 0) {
        int k;
        if (scanf("%d", &k) != 1) return 0;
        for (int i = 0; i < k; i++)
            if (scanf("%" SCNd64, &column[i]) != 1) return 0;
        int t = pick_type(column, k);
        uint64_t used = (uint64_t)k * types[t].size;
        total += used;
        printf("%s %" PRIu64 "\n", types[t].name, used);
    }
    printf("%" PRIu64 "\n", total);
    return 0;
}
