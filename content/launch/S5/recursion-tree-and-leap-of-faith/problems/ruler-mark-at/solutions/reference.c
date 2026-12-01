#include <stdio.h>

int mark_at(int k, long long p) {
    /* R(k) = R(k - 1), k, R(k - 1). Its middle is at position 2^(k - 1).
       1LL: a plain 1 is an int, and 1 << 59 does not fit in an int. */
    long long middle = 1LL << (k - 1);
    /* Base case: p is the middle mark. For k = 1 the only position is the middle. */
    if (p == middle) return k;
    /* Leap of faith: mark_at(k - 1, ...) is right for the smaller ruler. */
    if (p < middle) return mark_at(k - 1, p);
    return mark_at(k - 1, p - middle);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int k;
        long long p;
        scanf("%d %lld", &k, &p);
        printf("%d\n", mark_at(k, p));
    }
    return 0;
}
