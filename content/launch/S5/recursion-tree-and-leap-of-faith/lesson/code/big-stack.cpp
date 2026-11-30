#include <bits/stdc++.h>
using namespace std;

long long sumToRec(long long n) {
    if (n == 0) return 0;
    return n + sumToRec(n - 1);  // depth n
}

void solve() {
    cout << sumToRec(100000) << "\n";  // 10^5 frames deep
}

int main() {
    // C++: 10^5 small frames fit in an 8 MB stack, so main can call solve() directly.
    // For 10^6 or more, write the loop version instead.
    solve();
    return 0;
}
