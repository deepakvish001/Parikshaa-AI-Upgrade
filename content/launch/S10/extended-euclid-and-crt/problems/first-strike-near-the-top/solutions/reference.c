#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the first strike k >= 1 after which the hand is within w marks of 0, and its mark. */
void near_top(long long m, long long v, long long w, long long* k, long long* mark) {
    long long far = m, near = v, before = 0, now = 1;
    while (near > w) {
        long long q = far / near;
        long long rest = far - q * near;
        far = near;
        near = rest;
        long long next = before - q * now;
        before = now;
        now = next;
    }
    *k = now > 0 ? now : -now;
    *mark = now > 0 ? near : (m - near) % m;
}

int main(void) {
    int T;
    if (scanf("%d", &T) != 1) return 0;
    while (T--) {
        long long m, v, w, k, mark;
        if (scanf("%lld %lld %lld", &m, &v, &w) != 3) return 0;
        near_top(m, v, w, &k, &mark);
        printf("%lld %lld\n", k, mark);
    }
    return 0;
}
