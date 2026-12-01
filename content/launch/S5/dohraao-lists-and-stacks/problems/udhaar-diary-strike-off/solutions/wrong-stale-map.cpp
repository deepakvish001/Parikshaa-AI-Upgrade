#include <bits/stdc++.h>
using namespace std;

// Mistake: never removes the prefix sums of struck-off lines from the map. A later line can then
// match a prefix sum that is no longer on the page.
int strikeOff(const vector<int>& a, vector<int>& kept) {
    vector<long long> pre = {0};
    unordered_map<long long, int> where;
    where[0] = 0;
    kept.clear();
    int strikes = 0;
    for (int v : a) {
        long long p = pre.back() + v;
        auto it = where.find(p);
        if (it != where.end()) {
            int t = it->second;
            while ((int)pre.size() - 1 > t) {
                pre.pop_back();
                kept.pop_back();
            }
            strikes++;
        } else {
            kept.push_back(v);
            pre.push_back(p);
            where[p] = (int)pre.size() - 1;
        }
    }
    return strikes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> kept;
    int strikes = strikeOff(a, kept);
    string out = to_string(strikes) + " " + to_string(kept.size()) + "\n";
    for (size_t i = 0; i < kept.size(); i++) {
        if (i) out += ' ';
        out += to_string(kept[i]);
    }
    if (!kept.empty()) out += '\n';
    cout << out;
    return 0;
}
