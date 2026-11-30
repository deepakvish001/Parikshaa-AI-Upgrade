#include <bits/stdc++.h>
using namespace std;

// Wrong: the helper takes groups BY VALUE, so it adds x to a copy that is thrown away when
// the helper returns. The caller's lists stay empty and every line prints "r: -".
void addTo(vector<vector<long long>> groups, long long x, int k) {
    groups[x % k].push_back(x);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<vector<long long>> groups(k);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        addTo(groups, x, k);
    }
    for (int r = 0; r < k; r++) {
        cout << r << ':';
        if (groups[r].empty()) cout << " -";
        for (long long x : groups[r]) cout << ' ' << x;
        cout << '\n';
    }
    return 0;
}
