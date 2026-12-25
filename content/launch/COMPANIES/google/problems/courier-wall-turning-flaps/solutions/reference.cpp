#include <bits/stdc++.h>
using namespace std;

// flap[i * c + j] is the list of the box in row i, column j (from 0). Return c counts.
vector<long long> parcelsAtBottom(int r, int c, const vector<long long>& top, const vector<string>& flap) {
    vector<long long> now = top;
    for (int i = 0; i < r; i++) {
        vector<long long> below(c, 0);
        for (int j = 0; j < c; j++) {
            long long x = now[j];
            if (x == 0) continue;
            const string& ways = flap[(size_t)i * c + j];
            int len = ways.size();
            for (int k = 0; k < len; k++) {
                int to = j;
                if (ways[k] == 'L' && j > 0) to = j - 1;
                else if (ways[k] == 'R' && j < c - 1) to = j + 1;
                below[to] += x / len + (k < x % len ? 1 : 0);  // viz: split
            }
        }
        now.swap(below);
    }
    return now;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<long long> top(c);
    for (auto& v : top) cin >> v;
    vector<string> flap((size_t)r * c);
    for (auto& s : flap) cin >> s;
    vector<long long> bins = parcelsAtBottom(r, c, top, flap);
    for (int j = 0; j < c; j++) cout << bins[j] << (j + 1 < c ? ' ' : '\n');
    return 0;
}
