#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the count and writes the start of the first suspicious window into *first. */
int find_scams(int k, int m, char rule[][27], const char* s, int* first) {
    static unsigned long long accept[26][80], state[4][80], spent[80];
    int words = (m + 63) / 64;
    for (int i = 0; i < m; i++)
        for (int c = 0; rule[i][c]; c++) accept[rule[i][c] - 'a'][i >> 6] |= 1ULL << (i & 63);
    int count = 0;
    *first = 0;
    for (int t = 0; s[t]; t++) {
        const unsigned long long* ok = accept[s[t] - 'a'];
        for (int w = 0; w < words; w++) spent[w] = 0;
        for (int j = 0; j <= k; j++) {
            unsigned long long carry = 1;
            for (int w = 0; w < words; w++) {
                unsigned long long old = state[j][w];
                unsigned long long shifted = (old << 1) | carry;
                carry = old >> 63;
                state[j][w] = (shifted & ok[w]) | spent[w];
                spent[w] = shifted;
            }
        }
        if (state[k][(m - 1) >> 6] >> ((m - 1) & 63) & 1) {
            count++;
            if (*first == 0) *first = t - m + 2;
        }
    }
    return count;
}

int main(void) {
    int m, k;
    if (scanf("%d %d", &m, &k) != 2) return 0;
    static char rule[5000][27];
    static char s[200005];
    for (int i = 0; i < m; i++) scanf("%26s", rule[i]);
    scanf("%200000s", s);
    int first;
    int count = find_scams(k, m, rule, s, &first);
    printf("%d %d\n", count, first);
    return 0;
}
