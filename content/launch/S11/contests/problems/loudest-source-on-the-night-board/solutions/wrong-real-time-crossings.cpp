#include <bits/stdc++.h>
using namespace std;

// b[i], m[i] for i = 1..n. Return the entries as (source, first minute).
vector<pair<int, long long>> nightBoard(int n, long long T, const vector<long long>& b, const vector<long long>& m) {
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i + 1;
    sort(order.begin(), order.end(), [&](int x, int y) {
        if (m[x] != m[y]) return m[x] < m[y];
        if (b[x] != b[y]) return b[x] > b[y];
        return x < y;
    });
    vector<pair<int, long long>> st;
    long long last = LLONG_MIN;
    for (int i : order) {
        if (m[i] == last) continue;
        last = m[i];
        long long start = 0;  // viz: add
        while (!st.empty()) {
            int j = st.back().first;
            long long need = b[j] - b[i] + (i > j ? 1 : 0), d = m[i] - m[j];
            long long first = need > 0 ? (need + d - 1) / d : 0;
            bool gone = false;
            if (st.size() > 1) {
                int h = st[st.size() - 2].first;
                gone = (__int128)(b[h] - b[i]) * (m[j] - m[h]) <= (__int128)(b[h] - b[j]) * (m[i] - m[h]);
            } else {
                gone = need <= 0;
            }
            if (!gone) {
                start = first;
                break;
            }
            st.pop_back();
        }
        if (start <= T) st.push_back({i, start});
    }
    return st;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long T;
    cin >> n >> T;
    vector<long long> b(n + 1), m(n + 1);
    for (int i = 1; i <= n; i++) cin >> b[i] >> m[i];
    auto board = nightBoard(n, T, b, m);
    cout << board.size() << '\n';
    for (auto& e : board) cout << e.first << ' ' << e.second << '\n';
    return 0;
}
