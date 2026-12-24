#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The largest total of one pallet. */
long long most_bricks(int n, const int* s) {
    static long long count[200005], best[200005];
    int top = 0;
    for (int i = 0; i < n; i++) {
        count[s[i]]++;
        if (s[i] > top) top = s[i];
    }
    long long answer = 0;
    for (int v = 1; v <= top; v++) {
        if (!count[v]) continue;
        best[v] += v * count[v];
        if (best[v] > answer) answer = best[v];
        for (int m = 2 * v; m <= top; m += v)
            if (best[v] > best[m]) best[m] = best[v];
    }
    return answer;
}

int main(void) {
    int n;
    static int s[100005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%lld\n", most_bricks(n, s));
    return 0;
}
