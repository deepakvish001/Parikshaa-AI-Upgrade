#include <bits/stdc++.h>
using namespace std;

// Dry run: push 1..9 into a doubling array that starts with capacity 1.
// Each push pays 3 coins into a bank; the real work (1 write + any copies) is paid from it.
int main() {
    long long cap = 1, size = 0, bank = 0, total = 0;
    for (int x = 1; x <= 9; x++) {
        long long copies = 0;
        if (size == cap) { copies = size; cap *= 2; }
        size++;
        long long cost = 1 + copies;
        bank += 3 - cost;
        total += cost;
        printf("push %d: copies %lld, cost %lld, size %lld, cap %lld, bank %lld\n", x, copies, cost, size, cap, bank);
    }
    printf("total cost %lld, paid %d\n", total, 3 * 9);
    return 0;
}
