#include <bits/stdc++.h>
using namespace std;

vector<int> shedQueries(int m, const vector<pair<char, int>>& events) {
    int half = (m + 1) / 2, lows = 1 << half, highs = 1 << (m - half);
    vector<vector<int>> table(highs, vector<int>(lows, 0));
    vector<int> out;
    vector<int> have(1 << m, 0);
    for (auto [sign, x] : events) {
        int lo = x & (lows - 1), hi = x >> half;
        if (sign == '+') have[x]++;
        if (sign == '-') {
            for (int h = hi; h < highs; h = (h + 1) | hi) table[h][lo] -= have[x];
            have[x] = 0;
            continue;
        }
        if (sign == '?') {
            int total = table[hi][0];
            for (int s = lo; s; s = (s - 1) & lo) total += table[hi][s];
            out.push_back(total);
        } else {
            int delta = sign == '+' ? 1 : -1;
            for (int h = hi; h < highs; h = (h + 1) | hi)
                table[h][lo] += delta;  // viz: update
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, m;
    cin >> q >> m;
    vector<pair<char, int>> events(q);
    for (auto& e : events) cin >> e.first >> e.second;
    for (int v : shedQueries(m, events)) cout << v << '\n';
    return 0;
}
