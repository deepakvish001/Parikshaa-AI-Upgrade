#include <bits/stdc++.h>
using namespace std;

// size holds the team sizes, u is the number of umpires. Return the number of handshakes.
long long handshakes(const vector<int>& size, int u) {
    int total = 0; long long seen = 0;
    for (int s : size) {
        total += (int)(s * seen);  // viz: team
        seen += s;
    }
    return total + u * seen;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, u;
    cin >> k >> u;
    vector<int> size(k);
    for (int& s : size) cin >> s;
    cout << handshakes(size, u) << '\n';
    return 0;
}
