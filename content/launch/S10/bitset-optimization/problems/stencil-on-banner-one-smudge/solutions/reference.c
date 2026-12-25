#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static uint64_t where_[26][3300];
static uint64_t exact_[3200], near_[3200];

int stencil_places(const char* s, int m, char** holes, int* first) {
    int n = strlen(s);
    for (int i = 0; i < n; i++) where_[s[i] - 'a'][i / 64] |= (uint64_t)1 << (i % 64);
    int places = n - m + 1, words = (places + 63) / 64;
    for (int w = 0; w < words; w++) exact_[w] = ~(uint64_t)0;
    exact_[words - 1] >>= 64 * words - places;
    memcpy(near_, exact_, sizeof(exact_));
    for (int j = 0; j < m; j++) {
        int q = j / 64, r = j % 64;
        for (int w = 0; w < words; w++) {
            uint64_t low = 0, high = 0;
            for (const char* c = holes[j]; *c; c++) {
                low |= where_[*c - 'a'][w + q];
                high |= where_[*c - 'a'][w + q + 1];
            }
            uint64_t fits = r == 0 ? low : (low >> r) | (high << (64 - r));
            near_[w] = (near_[w] & fits) | exact_[w];
            exact_[w] &= fits;
        }
    }
    int good = 0;
    *first = 0;
    for (int w = 0; w < words; w++) {
        if (near_[w] && !*first) *first = w * 64 + __builtin_ctzll(near_[w]) + 1;
        good += __builtin_popcountll(near_[w]);
    }
    return good;
}

int main(void) {
    static char s[200005];
    static char* holes[10000];
    char one[32];
    int m;
    if (scanf("%200000s %d", s, &m) != 2) return 0;
    for (int j = 0; j < m; j++) {
        scanf("%31s", one);
        holes[j] = (char*)malloc(strlen(one) + 1);
        strcpy(holes[j], one);
    }
    int first;
    int good = stencil_places(s, m, holes, &first);
    printf("%d %d\n", good, first);
    return 0;
}
