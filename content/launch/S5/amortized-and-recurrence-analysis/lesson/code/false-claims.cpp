#include <bits/stdc++.h>
using namespace std;

// Two growth rules that look cheap but are not, counted by copies.
// Part 1: grow by a fixed +4 instead of doubling.
long long copiesFor(long long n, bool doubling) {
    long long cap = 1, size = 0, copies = 0;
    for (long long i = 0; i < n; i++) {
        if (size == cap) { copies += size; cap = doubling ? cap * 2 : cap + 4; }
        size++;
    }
    return copies;
}

// Part 2: start full at size 1024, then push, pop, push, pop ... 10 times each.
// shrinkAt = 2 halves the block when size drops to cap/2; shrinkAt = 4 waits for cap/4.
long long thrash(long long shrinkAt) {
    long long cap = 1024, size = 1024, copies = 0;
    for (int r = 0; r < 10; r++) {
        size++;                                        // push
        if (size > cap) { copies += size - 1; cap *= 2; }
        size--;                                        // pop
        if (size <= cap / shrinkAt) { copies += size; cap /= 2; }
    }
    return copies;
}

int main() {
    for (long long n : {1000LL, 10000LL, 100000LL})
        printf("n=%-6lld copies with +4: %-10lld copies with x2: %lld\n", n, copiesFor(n, false), copiesFor(n, true));
    printf("20 ops at the edge, shrink at 1/2: %lld copies\n", thrash(2));
    printf("20 ops at the edge, shrink at 1/4: %lld copies\n", thrash(4));
    return 0;
}
