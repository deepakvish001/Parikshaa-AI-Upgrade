#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SIZE (1 << 18)
long long keys[SIZE];
int counts[SIZE];

int slot(long long key) {
    unsigned long long h = (unsigned long long)key * 11400714819323198485ULL;
    int s = (int)(h >> 46);
    while (keys[s] != 0 && keys[s] != key) s = (s + 1) & (SIZE - 1);
    return s;
}

long long pack(const char* c) {
    long long v = 0;
    for (int i = 0; c[i]; i++) v = v * 27 + (c[i] - 'a' + 1);
    return v;
}

long long count_slips(int n, int k, char codes[][12]) {
    long long total = 0;
    for (int j = 0; j < n; j++) {
        char c[12];
        strcpy(c, codes[j]);
        for (int p = 0; c[p] && c[p + 1]; p++) {
            if (c[p] != c[p + 1]) {
                char t = c[p]; c[p] = c[p + 1]; c[p + 1] = t;
                int s = slot(pack(c));
                if (keys[s]) total += counts[s];
                c[p + 1] = c[p]; c[p] = t;
            }
        }
        long long key = pack(codes[j]);
        int s = slot(key);
        keys[s] = key;
        counts[s]++;                                    // viz: add
        if (j >= k) counts[slot(pack(codes[j - k]))]--;  // viz: drop
    }
    return total;
}

char codes[50005][12];

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%11s", codes[i]);
    printf("%lld\n", count_slips(n, k, codes));
    return 0;
}
