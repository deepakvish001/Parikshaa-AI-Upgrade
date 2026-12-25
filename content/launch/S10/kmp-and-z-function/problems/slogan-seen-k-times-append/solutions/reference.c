#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the fewest letters to append to t so that p appears at least k times. */
long long letters_to_add(const char* t, const char* p, int k) {
    int n = strlen(t), m = strlen(p);
    int* pi = (int*)calloc(m, sizeof(int));
    for (int i = 1; i < m; i++) {
        int j = pi[i - 1];
        while (j && p[i] != p[j]) j = pi[j - 1];
        pi[i] = j + (p[i] == p[j]);
    }
    int matched = 0, seen = 0;
    for (int i = 0; i < n; i++) {
        while (matched && t[i] != p[matched]) matched = pi[matched - 1];
        if (t[i] == p[matched]) matched++;
        if (matched == m) {
            seen++;
            matched = pi[m - 1];
        }
    }
    long long answer = 0;
    if (seen < k) answer = (m - matched) + (long long)(k - seen - 1) * (m - pi[m - 1]);
    free(pi);
    return answer;
}

int main(void) {
    static char t[100005], p[100005];
    int k;
    if (scanf("%d %100000s %100000s", &k, t, p) != 3) return 0;
    printf("%lld\n", letters_to_add(t, p, k));
    return 0;
}
