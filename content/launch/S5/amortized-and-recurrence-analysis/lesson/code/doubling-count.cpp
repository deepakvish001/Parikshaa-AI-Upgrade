#include <bits/stdc++.h>
using namespace std;

// A dynamic array that doubles when full. We count the work instead of timing it.
// One write per push, plus one copy for every item moved to the bigger block.
int main() {
    vector<long long> sizes = {10, 100, 1000, 1000000};
    cout << "n       writes  copies   total    max one push\n";
    for (long long n : sizes) {
        long long cap = 1, size = 0, copies = 0, maxOne = 0;
        for (long long i = 0; i < n; i++) {
            long long cost = 1;            // writing the new item
            if (size == cap) {             // full: move everything to a block twice as big
                copies += size;
                cost += size;
                cap *= 2;
            }
            size++;
            maxOne = max(maxOne, cost);
        }
        long long total = n + copies;
        printf("%-7lld %-7lld %-8lld %-8lld %lld\n", n, n, copies, total, maxOne);
    }
    cout << "total is always below 3n\n";
    return 0;
}
