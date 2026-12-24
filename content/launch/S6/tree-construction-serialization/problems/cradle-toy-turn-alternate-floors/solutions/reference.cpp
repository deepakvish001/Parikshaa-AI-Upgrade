#include <bits/stdc++.h>
using namespace std;

// Return the record of the toy after the swaps.
vector<int> turnedRecord(const vector<int>& record) {
    int m = record.size();
    vector<int> left(m, -1), right(m, -1);
    vector<pair<int, int>> places, stack;
    for (int i = 0; i < m; i++) {
        if (!places.empty()) {
            auto [owner, side] = places.back();
            places.pop_back();
            (side == 0 ? left : right)[owner] = i;
        }
        if (record[i]) {
            places.push_back({i, 1});
            places.push_back({i, 0});
        }
    }
    vector<int> out;
    stack.push_back({0, 1});
    while (!stack.empty()) {
        auto [at, floor] = stack.back();
        stack.pop_back();
        out.push_back(record[at]);  // viz: write
        if (record[at]) {
            int a = left[at], b = right[at];
            if (floor % 2) swap(a, b);
            stack.push_back({b, floor + 1});
            stack.push_back({a, floor + 1});
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> record(m);
    for (int& x : record) cin >> x;
    vector<int> out = turnedRecord(record);
    for (int i = 0; i < m; i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
