#include <bits/stdc++.h>
using namespace std;

// Returns the number of strike-offs; kept gets the amounts left on the page, oldest first.
int strikeOff(const vector<int>& a, vector<int>& kept) {
    vector<long long> pre = {0};  // pre[t] = sum of the first t kept lines; up to 10^10: 64 bits
    unordered_map<long long, int> where;  // prefix sum -> its index in pre (all different)
    where.reserve(a.size() * 2 + 1);
    where[0] = 0;
    kept.clear();
    int strikes = 0;
    for (int v : a) {
        long long p = pre.back() + v;
        auto it = where.find(p);
        if (it != where.end()) {
            // The kept lines after index t, together with v, add up to 0: strike them all.
            int t = it->second;
            while ((int)pre.size() - 1 > t) {
                where.erase(pre.back());
                pre.pop_back();
                kept.pop_back();
            }
            strikes++;  // viz: strike
        } else {
            kept.push_back(v);
            pre.push_back(p);
            where[p] = (int)pre.size() - 1;  // viz: keep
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
