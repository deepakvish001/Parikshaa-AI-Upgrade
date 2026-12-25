#include <bits/stdc++.h>
using namespace std;

// Return the moves as {a, b, c, d}, places numbered from 1.
vector<array<int, 4>> swapSections(vector<int> p) {
    int n = p.size();
    vector<array<int, 4>> moves;
    for (int i = 0; i < n; i++) {
        int j = i;
        while (p[j] != i + 1) j++;  // viz: find
        if (j == i) continue;
        int s = max_element(p.begin() + i, p.begin() + j) - p.begin();
        int y = p[s], q = n;
        if (y < n) {
            q = j;
            while (p[q] != y + 1) q++;
        }
        vector<int> part(p.begin() + j, p.begin() + q);
        part.insert(part.end(), p.begin() + s + 1, p.begin() + j);
        part.insert(part.end(), p.begin() + i, p.begin() + s + 1);
        copy(part.begin(), part.end(), p.begin() + i);
        moves.push_back({i + 1, s + 1, j + 1, q});
    }
    return moves;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> p(n);
        for (int& x : p) cin >> x;
        auto moves = swapSections(p);
        cout << moves.size() << '\n';
        for (auto& m : moves) cout << m[0] << ' ' << m[1] << ' ' << m[2] << ' ' << m[3] << '\n';
    }
    return 0;
}
