#include <bits/stdc++.h>
using namespace std;

// Return n + 1 counts, for 0..n.
vector<int> litLamps(int n) {
    vector<int> bits(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        for (int b = 0; b < 8; b++) bits[i] += (i >> b) & 1;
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
