#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

/* weights[j] belongs to letter j. Writes strlen(t) + 1 numbers, modulo 1000000007, into answers. */
void more_keys(int k, const int* weights, const char* w, const char* t, long long* answers) {
    long long total = 0, cost[26];
    for (int j = 0; j < k; j++) total += weights[j];
    for (int j = 0; j < k; j++) {
        long long inverse = 1, rest = weights[j];
        for (long long e = MOD - 2; e; e >>= 1, rest = rest * rest % MOD)
            if (e & 1) inverse = inverse * rest % MOD;
        cost[j] = total * inverse % MOD;
    }
    int m = strlen(w), n = strlen(t);
    int* fail = (int*)calloc(m + 1, sizeof(int));
    long long* head = (long long*)calloc(m + 1, sizeof(long long));
    long long product = 1;
    int state = 0;
    for (int i = 1; i <= m; i++) {
        if (i > 1) {
            while (state && w[i - 1] != w[state]) state = fail[state];
            if (w[i - 1] == w[state]) state++;
            fail[i] = state;
        }
        product = product * cost[w[i - 1] - 'a'] % MOD;
        head[i] = (head[fail[i]] + product) % MOD;
    }
    answers[0] = head[m];
    state = 0;
    for (int i = 0; i < n; i++) {
        if (state < m) {
            while (state && t[i] != w[state]) state = fail[state];
            if (t[i] == w[state]) state++;
        }
        answers[i + 1] = (head[m] - head[state] + MOD) % MOD;
    }
    free(fail);
    free(head);
}

int main(void) {
    static char w[100005], t[100005];
    static long long answers[100005];
    int k, weights[26];
    if (scanf("%d", &k) != 1) return 0;
    for (int j = 0; j < k; j++) scanf("%d", &weights[j]);
    scanf("%100000s %100000s", w, t);
    more_keys(k, weights, w, t, answers);
    int n = strlen(t);
    for (int i = 0; i <= n; i++) printf("%lld%c", answers[i], i == n ? '\n' : ' ');
    return 0;
}
