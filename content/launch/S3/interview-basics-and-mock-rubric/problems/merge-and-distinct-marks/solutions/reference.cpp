#include <bits/stdc++.h>
using namespace std;

// 2 pointers. The loop runs while EITHER list has scores left, so an empty list and
// the tail of the longer list need no special code.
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
    merged.reserve(n + m);
    int i = 0, j = 0;
    while (i < n || j < m) {
        long long x;
        char src;
        if (j == m || (i < n && a[i] <= b[j])) {
            x = a[i++];
            src = 'A';
        } else {
            x = b[j++];
            src = 'B';
        }
        merged.push_back(x);
        if (distinct.empty() || distinct.back() != x) distinct.push_back(x);
        size_t kept = distinct.size();                                         // viz: take
        (void)src;
        (void)kept;
    }
    string out;
    for (size_t k = 0; k < merged.size(); k++) out += (k ? " " : "") + to_string(merged[k]);
    out += "\n";
    for (size_t k = 0; k < distinct.size(); k++) out += (k ? " " : "") + to_string(distinct[k]);
    out += "\n";                                                               // viz: answer
    cout << out;
    return 0;
}
