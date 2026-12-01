#include <stdio.h>

/* The pattern after n folds has 2^n - 1 creases. Returns the number of V creases among the
   first p and writes the crease at position p into *letter. Depth <= n <= 60. */
long long crease(int n, long long p, char* letter) {
    if (n == 1) {
        *letter = 'V';
        return 1;
    }
    long long mid = 1LL << (n - 1);
    if (p < mid) return crease(n - 1, p, letter);
    if (p == mid) {
        *letter = 'V';
        return (1LL << (n - 2)) + 1;
    }
    long long q = (1LL << n) - p; /* p mirrors q in the left half */
    char c;
    long long sub = crease(n - 1, q, &c);
    long long pre = sub - (c == 'V' ? 1 : 0);
    long long r = p - mid;
    *letter = (c == 'V') ? 'M' : 'V';
    return 1 + r + pre;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int n;
        long long p;
        scanf("%d %lld", &n, &p);
        char letter;
        long long cnt = crease(n, p, &letter);
        printf("%c %lld\n", letter, cnt);
    }
    return 0;
}
