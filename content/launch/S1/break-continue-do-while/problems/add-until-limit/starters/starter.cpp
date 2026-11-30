#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long L;
    int n;
    cin >> L >> n;   // L and n are already read; read each size inside your loop with cin >> x

    // yahan likho: count = 0, total = 0 (64-bit); for each video read x; if total + x > L, break; else add x to total and 1 to count; print count and total

    return 0;
}
