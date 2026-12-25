#include <bits/stdc++.h>
using namespace std;

// Return n + 1 counts, for 0..n.
vector<int> litLamps(int n) {
    vector<int> bits(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        bits[i] = bits[i >> 1] + (i & 1);  // viz: fill
    }
    return bits;
}

int main() {
    int n;
    cin >> n;
    for (int x : litLamps(n)) cout << x << ' ';
    cout << '\n';
    return 0;
}
