#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of different strings that can be left, modulo 10^9 + 7. */
long long count_necklaces(const char* s) {
    const long long MOD = 1000000007LL;
    int n = strlen(s);
    int* state = calloc(n + 1, sizeof(int));
    int* parent = calloc(n + 1, sizeof(int));
    int* letter = calloc(n + 1, sizeof(int));
    int* child = calloc((size_t)(n + 1) * 26, sizeof(int));
    long long* total = calloc(n + 1, sizeof(long long));
    long long* stored = calloc((size_t)(n + 1) * 26, sizeof(long long));
    letter[0] = -1;
    int at = 0, used = 1;
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a';
        if (letter[at] == c) {
            at = parent[at];
        } else {
            if (!child[at * 26 + c]) {
                parent[used] = at;
                letter[used] = c;
                child[at * 26 + c] = used++;
            }
            at = child[at * 26 + c];
        }
        state[i + 1] = at;
    }
    long long ways = 0;
    for (int i = n; i >= 0; i--) {
        int node = state[i];
        ways = (total[node] + (node == state[n])) % MOD;
        if (i) {
            int before = state[i - 1], key = before * 26 + (s[i - 1] - 'a');
            total[before] = (total[before] + ways - stored[key] + MOD) % MOD;
            stored[key] = ways;
        }
    }
    free(state);
    free(parent);
    free(letter);
    free(child);
    free(total);
    free(stored);
    return ways;
}

int main(void) {
    static char s[200005];
    if (scanf("%200004s", s) != 1) return 0;
    printf("%lld\n", count_necklaces(s));
    return 0;
}
