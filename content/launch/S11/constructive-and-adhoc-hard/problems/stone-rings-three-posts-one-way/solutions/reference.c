#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long gather(const int* at, int rings, int post, const long long* one, const long long* two) {
    long long cost = 0;
    for (int i = rings - 1; i >= 0; i--) {
        int here = at[i];
        if (here == post) continue;
        if ((post - here + 3) % 3 == 1) cost += 1 + two[i];
        else cost += 2 + one[i] + two[i];
        post = (here + 2) % 3;
    }
    return cost % MOD;
}

/* Returns the smallest number of moves from s to t, modulo 1000000007. */
long long ring_moves(const char* s, const char* t) {
    int n = strlen(s);
    long long* one = (long long*)calloc(n + 1, sizeof(long long));
    long long* two = (long long*)calloc(n + 1, sizeof(long long));
    int* now = (int*)malloc(sizeof(int) * n);
    int* goal = (int*)malloc(sizeof(int) * n);
    int* mirrored = (int*)malloc(sizeof(int) * n);
    for (int m = 1; m <= n; m++) {
        one[m] = (2 * two[m - 1] + 1) % MOD;
        two[m] = (2 * two[m - 1] + one[m - 1] + 2) % MOD;
    }
    for (int i = 0; i < n; i++) {
        now[i] = s[i] - 'A';
        goal[i] = t[i] - 'A';
        mirrored[i] = (3 - goal[i]) % 3;
    }
    long long answer = 0;
    int top = n - 1;
    while (top >= 0 && now[top] == goal[top]) top--;
    if (top >= 0) {
        int start = now[top];
        int steps = (goal[top] - start + 3) % 3, other = (start + 2) % 3;
        long long first = gather(now, top, other, one, two);
        if (steps == 1) answer = (first + 1 + gather(mirrored, top, (3 - other) % 3, one, two)) % MOD;
        else answer = (first + 2 + one[top] + gather(mirrored, top, (3 - start) % 3, one, two)) % MOD;
    }
    free(one);
    free(two);
    free(now);
    free(goal);
    free(mirrored);
    return answer;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    static char s[200005], t[200005];
    while (q--) {
        if (scanf("%200000s %200000s", s, t) != 2) return 0;
        printf("%lld\n", ring_moves(s, t));
    }
    return 0;
}
