#include <bits/stdc++.h>
using namespace std;

// The board is a deque<string>: pop_front() and push_back() are both O(1).
// Only shift = (sum of k) mod n moves matter, and shift < n, so the moves cost O(n) in total.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    deque<string> line(n);
    for (auto& name : line) cin >> name;
    long long shift = 0;                            // k needs 64 bits; shift stays below n
    for (int i = 0; i < m; i++) {
        long long k;
        cin >> k;
        shift = (shift + k % n) % n;                // viz: round
    }
    for (long long j = 0; j < shift; j++) {
        string moved = line.front();
        line.pop_front();
        line.push_back(moved);                      // viz: move
    }
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += line[i];
    }
    out += '\n';                                    // viz: answer
    cout << out;
    return 0;
}
