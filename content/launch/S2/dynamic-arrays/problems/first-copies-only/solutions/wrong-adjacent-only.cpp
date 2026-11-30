#include <bits/stdc++.h>
using namespace std;

// Wrong: drops a token only when it equals the token just before it. That removes repeats
// that stand side by side, but a repeat further away (4 9 4) is kept.
vector<long long> firstCopies(const vector<long long>& v) {
    vector<long long> firsts;
    for (int i = 0; i < (int)v.size(); i++) {
        if (i > 0 && v[i] == v[i - 1]) continue;
        firsts.push_back(v[i]);
    }
    return firsts;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    vector<long long> firsts = firstCopies(v);
    cout << firsts.size() << '\n';
    for (size_t i = 0; i < firsts.size(); i++) {
        if (i > 0) cout << ' ';
        cout << firsts[i];
    }
    cout << '\n';
    return 0;
}
