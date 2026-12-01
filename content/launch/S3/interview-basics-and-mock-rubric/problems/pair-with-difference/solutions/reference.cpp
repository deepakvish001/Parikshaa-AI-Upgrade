#include <bits/stdc++.h>
using namespace std;

// Sort, group equal balances, then 1 pointer finds the group vals[i] + k.
// Balances fit in int, but vals[i] + k reaches 4 * 10^9 and the count reaches
// 3.2 * 10^9: long long for both.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    sort(a.begin(), a.end());
    vector<long long> vals, cnts;
    for (long long x : a) {
        if (!vals.empty() && vals.back() == x) cnts.back()++;
        else {
            vals.push_back(x);
            cnts.push_back(1);
        }
    }
    long long ans = 0;
    size_t j = 0;
    for (size_t i = 0; i < vals.size(); i++) {
        long long c = cnts[i], add;
        if (k == 0) {
            add = c * (c - 1) / 2;
        } else {
            long long target = vals[i] + k;
            while (j < vals.size() && vals[j] < target) j++;
            add = (j < vals.size() && vals[j] == target) ? c * cnts[j] : 0;
        }
        ans += add;                                                            // viz: group
    }
    string out = to_string(ans) + "\n";                                        // viz: answer
    cout << out;
    return 0;
}
