#include <bits/stdc++.h>
using namespace std;

// Return {smallest gap, kind}, or {-1, -1}.
pair<int, int> closestTwins(const vector<int>& t) {
    vector<int> last(100001, -1);
    int gap = -1, kind = -1;
    for (int i = 0; i < (int)t.size(); i++) {
        int x = t[i];
        if (last[x] >= 0 && (gap == -1 || i - last[x] < gap)) {
            gap = i - last[x];
            kind = x;
        }
        if (last[x] < 0) last[x] = i;  // viz: toy
    }
    return {gap, kind};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    auto [gap, kind] = closestTwins(t);
    cout << gap << ' ' << kind << '\n';
    return 0;
}
