#include <bits/stdc++.h>
using namespace std;

// Returns the row of kinds (from 1), or an empty vector if no good row exists.
vector<int> arrangeRow(const vector<int>& c) {
    // A max-heap of (plates left, -kind): the top has the most plates left, and on a tie the
    // smaller kind number (because -kind is then larger).
    priority_queue<pair<int, int>> heap;
    for (int k = 0; k < (int)c.size(); k++) heap.push({c[k], -k});
    vector<int> row;
    int prev = -1;
    while (!heap.empty()) {
        auto [left, negk] = heap.top();
        heap.pop();
        int k = -negk;
        if (k == prev) {
            // The best kind is the one we just placed: it may not go next to itself.
            if (heap.empty()) return {};  // only that kind is left: no good row exists
            auto second = heap.top();
            heap.pop();
            heap.push({left, negk});  // viz: skip
            left = second.first;
            k = -second.second;
        }
        row.push_back(k + 1);  // viz: place
        if (left - 1 > 0) heap.push({left - 1, -k});
        prev = k;
    }
    return row;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> c(n);
    for (auto& x : c) cin >> x;
    vector<int> row = arrangeRow(c);
    if (row.empty()) {
        cout << -1 << '\n';
        return 0;
    }
    string out;
    for (int i = 0; i < (int)row.size(); i++) {
        if (i) out += ' ';
        out += to_string(row[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
