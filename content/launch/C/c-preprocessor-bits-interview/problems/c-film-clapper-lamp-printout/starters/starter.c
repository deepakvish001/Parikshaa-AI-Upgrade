#include <stdio.h>
#include <string.h>

// play one input line of the program
void shoot(unsigned s, long long n, unsigned *end, unsigned long long *lit) {
    *end = s;
    *lit = 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        unsigned s, end;
        long long n;
        unsigned long long lit;
        if (scanf("%u %lld", &s, &n) != 2) break;
        shoot(s, n, &end, &lit);
        printf("%u %llu\n", end, lit);
    }
    return 0;
}
