#include <bits/stdc++.h>
using namespace std;

// a, b: clean lists of free slots [l, r): sorted, no overlap, no touch inside one list.
vector<pair<long long, long long>> commonSlots(const vector<pair<long long, long long>>& a,
                                               const vector<pair<long long, long long>>& b) {
    size_t i = 0, j = 0;
    vector<pair<long long, long long>> res;
    while (i < a.size() && j < b.size()) {
        long long lo = std::max(a[i].first, b[j].first);
        long long hi = std::min(a[i].second, b[j].second);  // viz: compare
        if (lo < hi) {
            // A real common slot (lo == hi would be an empty slot: they only touch).
            res.push_back({lo, hi});  // viz: take
        }
        // The slot that ends first cannot meet any later slot of the other list: move past it.
        if (a[i].second < b[j].second) i++;
        else j++;
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<pair<long long, long long>> a(n), b(m);
        for (auto& s : a) cin >> s.first >> s.second;
        for (auto& s : b) cin >> s.first >> s.second;
        vector<pair<long long, long long>> res = commonSlots(a, b);
        out += to_string(res.size()) + "\n";
        for (auto& s : res) out += to_string(s.first) + " " + to_string(s.second) + "\n";
    }
    cout << out;
    return 0;
}
