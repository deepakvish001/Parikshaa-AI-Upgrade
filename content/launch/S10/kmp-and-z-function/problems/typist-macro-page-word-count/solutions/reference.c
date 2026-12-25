#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Macro v (1..q): kind[v] is 'L' (left[v] = letter, a = 0) or 'C' (macros left[v], right[v]). */
long long count_in_page(int q, const char* kind, const int* left, const int* right, const char* p) {
    const long long mod = 1000000007;
    int m = strlen(p), width = m + 1;
    int* step = (int*)calloc((size_t)width * 26, sizeof(int));
    step[p[0] - 'a'] = 1;
    for (int state = 1, fall = 0; state <= m; state++) {
        memcpy(step + state * 26, step + fall * 26, 26 * sizeof(int));
        if (state < m) {
            step[state * 26 + p[state] - 'a'] = state + 1;
            fall = step[fall * 26 + p[state] - 'a'];
        }
    }
    int* end = (int*)malloc((size_t)(q + 1) * width * sizeof(int));
    int* found = (int*)malloc((size_t)(q + 1) * width * sizeof(int));
    for (int v = 1; v <= q; v++) {
        for (int s = 0; s <= m; s++) {
            int here = v * width + s;
            if (kind[v] == 'L') {
                end[here] = step[s * 26 + left[v]];
                found[here] = end[here] == m;
            } else {
                int first = left[v] * width + s;
                int second = right[v] * width + end[first];
                end[here] = end[second];
                found[here] = (int)(((long long)found[first] + found[second]) % mod);
            }
        }
    }
    long long answer = found[q * width];
    free(step);
    free(end);
    free(found);
    return answer;
}

int main(void) {
    static char kind[1005], p[2005];
    static int left[1005], right[1005];
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int v = 1; v <= q; v++) {
        scanf(" %c", &kind[v]);
        if (kind[v] == 'L') {
            char x;
            scanf(" %c", &x);
            left[v] = x - 'a';
        } else {
            scanf("%d %d", &left[v], &right[v]);
        }
    }
    scanf("%2000s", p);
    printf("%lld\n", count_in_page(q, kind, left, right, p));
    return 0;
}
