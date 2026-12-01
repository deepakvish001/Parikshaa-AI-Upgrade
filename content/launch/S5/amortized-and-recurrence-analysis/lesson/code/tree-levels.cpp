#include <bits/stdc++.h>
using namespace std;

// Draw the recursion tree of T(n) = a*T(n/b) + n level by level, for n = 16.
// Each level has a^i nodes of size n/b^i, and each node does work equal to its size.
void levels(const char* name, long long a, long long b, long long n) {
    printf("%s  (a=%lld, b=%lld, f(n)=n)\n", name, a, b);
    long long nodes = 1, size = n, total = 0;
    for (int i = 0; size >= 1; i++) {
        long long work = nodes * size;
        total += work;
        printf("  level %d: %lld nodes of size %lld, work %lld\n", i, nodes, size, work);
        nodes *= a;
        size /= b;
    }
    printf("  total %lld\n", total);
}

int main() {
    levels("merge sort", 2, 2, 16);         // every level the same: n per level
    levels("quickselect, lucky", 1, 2, 16); // shrinking levels: the top wins
    levels("four halves", 4, 2, 16);        // growing levels: the leaves win
    return 0;
}
