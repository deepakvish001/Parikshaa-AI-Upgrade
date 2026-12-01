#include <bits/stdc++.h>
using namespace std;

long long countBoxes(long long n) {
    // Base case: a box of 1 laddoo is not split. It is the only box.
    if (n == 1) {
        long long total = 1;  // viz: base
        return total;
    }
    // Leap of faith: countBoxes(a) = 2a - 1 and countBoxes(b) = 2b - 1 for the two halves.
    // 1 + (2a - 1) + (2b - 1) = 2(a + b) - 1 = 2n - 1. It can reach 3999999999, so long long.
    long long total = 2 * n - 1;  // viz: formula
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        out += to_string(countBoxes(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
