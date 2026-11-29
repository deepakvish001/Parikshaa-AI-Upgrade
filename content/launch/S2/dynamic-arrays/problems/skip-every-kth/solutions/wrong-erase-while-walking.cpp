#include <bits/stdc++.h>
using namespace std;

// Wrong: removes from the SAME list while walking it with an index. After each erase every
// later value moves one box to the left, so i + 1 is no longer the value's first position
// and the wrong values are removed.
vector<long long> skipEveryKth(vector<long long>& v, int k) {
    for (int i = 0; i < (int)v.size(); i++) {
        if ((i + 1) % k == 0) v.erase(v.begin() + i);
    }
    return v;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    vector<long long> kept = skipEveryKth(v, k);
    cout << kept.size() << '\n';
    for (size_t i = 0; i < kept.size(); i++) {
        if (i > 0) cout << ' ';
        cout << kept[i];
    }
    cout << '\n';
    return 0;
}
