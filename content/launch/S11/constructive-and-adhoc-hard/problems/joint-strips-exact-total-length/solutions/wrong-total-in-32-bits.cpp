#include <bits/stdc++.h>
using namespace std;

// Return heights 1..n in an order whose strips add up to S, or an empty vector if there is none.
vector<int> jointStrips(int n, long long S) {
    long long missing = (int)((long long)n * (n - 1) / 2 - S);
    long long half = (n - 1) / 2;
    if (missing < 0 || missing > half * (n - 1 - half)) return {};
    vector<int> own(n + 1, 1), after(n + 1, 0), row;
    own[n] = 0;
    for (int w = 1; missing > 0; w++) {
        long long d = std::min<long long>(missing, n - 2 * w);
        own[w + d] = 0;
        own[w] = 2;
        missing -= d;
    }
    vector<pair<int, int>> chains;
    for (int h = n; h >= 1; h--) {
        if (own[h] == 0) {
            chains.push_back({h, h});  // viz: start
        } else if (own[h] == 1) {
            after[chains.back().second] = h;
            chains.back().second = h;  // viz: extend
        } else {
            pair<int, int> second = chains.back();
            chains.pop_back();
            after[chains.back().second] = h;
            after[h] = second.first;
            chains.back().second = second.second;  // viz: join
        }
    }
    for (int h = chains[0].first; h != 0; h = after[h]) row.push_back(h);
    return row;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long S;
        cin >> n >> S;
        vector<int> row = jointStrips(n, S);
        if (row.empty()) {
            cout << -1 << '\n';
            continue;
        }
        for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
        cout << '\n';
    }
    return 0;
}
