#include <bits/stdc++.h>
using namespace std;

// Bug: merges only while BOTH lists have scores left and then stops. Whatever is
// left in the longer list (its tail) is never printed: on sample 3 the last 9 is lost.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cin >> m;
    vector<long long> b(m);
    for (auto& x : b) cin >> x;
    vector<long long> merged, distinct;
    int i = 0, j = 0;
    while (i < n && j < m) {
        long long x = (a[i] <= b[j]) ? a[i++] : b[j++];
        merged.push_back(x);
        if (distinct.empty() || distinct.back() != x) distinct.push_back(x);
    }
    string out;
    for (size_t k = 0; k < merged.size(); k++) out += (k ? " " : "") + to_string(merged[k]);
    out += "\n";
    for (size_t k = 0; k < distinct.size(); k++) out += (k ? " " : "") + to_string(distinct[k]);
    out += "\n";
    cout << out;
    return 0;
}
