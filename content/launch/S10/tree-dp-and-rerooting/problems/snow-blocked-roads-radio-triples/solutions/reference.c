#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* people and par are indexed 1..n (par from 2). Return the total modulo 1000000007. */
long long total_radio_calls(int n, const int* people, const int* par) {
    const long long M = 1000000007LL;
    long long* ways = malloc((n + 1) * sizeof(long long));
    long long* one = malloc((n + 1) * sizeof(long long));
    long long* two = malloc((n + 1) * sizeof(long long));
    long long* three = malloc((n + 1) * sizeof(long long));
    long long* done = calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        ways[i] = 1;
        one[i] = people[i] % M;
        two[i] = one[i] * one[i] % M;
        three[i] = two[i] * one[i] % M;
    }
    for (int v = n; v >= 2; v--) {
        int u = par[v];
        long long a = ways[u], b = ways[v];
        long long x1 = one[u], x2 = two[u], x3 = three[u];
        long long y1 = one[v], y2 = two[v], y3 = three[v];
        done[u] = (2 * ((done[u] * b + done[v] * a) % M) + a * y3) % M;
        one[u] = (2 * x1 * b + a * y1) % M;
        two[u] = (2 * (x2 * b % M) + 2 * (x1 * y1 % M) + a * y2) % M;
        three[u] = (2 * (x3 * b % M) + 3 * (x2 * y1 % M) + 3 * (x1 * y2 % M) + a * y3) % M;
        ways[u] = 2 * a * b % M;
    }
    long long answer = (done[1] + three[1]) % M;
    free(ways); free(one); free(two); free(three); free(done);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* people = calloc(n + 1, sizeof(int));
    int* par = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &people[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &par[i]);
    printf("%lld\n", total_radio_calls(n, people, par));
    free(people); free(par);
    return 0;
}
