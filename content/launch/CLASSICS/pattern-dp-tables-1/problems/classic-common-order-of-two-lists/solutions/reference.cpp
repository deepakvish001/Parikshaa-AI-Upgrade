#include <bits/stdc++.h>
using namespace std;

int sharedStops(const vector<int>& a, const vector<int>& b) {
    vector<int> where(1000001, -1);
    for (int j = 0; j < (int)b.size(); j++) where[b[j]] = j;
    vector<int> ends;
    for (int x : a) {
        int p = where[x];
        if (p < 0) continue;
        auto it = lower_bound(ends.begin(), ends.end(), p);
        if (it == ends.end()) ends.push_back(p); else *it = p;  // viz: stop
    }
    return ends.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    cout << sharedStops(a, b) << '\n';
    return 0;
}
