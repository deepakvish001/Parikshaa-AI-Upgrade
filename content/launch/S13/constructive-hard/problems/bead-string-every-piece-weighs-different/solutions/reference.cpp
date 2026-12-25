#include <bits/stdc++.h>
using namespace std;

bool isPrime(int p) {
    for (int d = 2; d * d <= p; d++)
        if (p % d == 0) return false;
    return true;
}

// Return the n weights in order.
vector<int> stringBeads(int n, int b) {
    int p = max(3, n + 1);
    while (!isPrime(p)) p++;
    vector<int> beads;
    int before = 0;
    for (int k = 1; k <= n; k++) {
        int square = k * k % p;
        beads.push_back(b + p - 1 + square - before);  // viz: bead
        before = square;
    }
    return beads;
}

int main() {
    int n, b;
    cin >> n >> b;
    for (int w : stringBeads(n, b)) cout << w << ' ';
    cout << '\n';
    return 0;
}
