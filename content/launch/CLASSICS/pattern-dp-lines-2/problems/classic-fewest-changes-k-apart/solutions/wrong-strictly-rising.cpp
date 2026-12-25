#include <bits/stdc++.h>
using namespace std;

int fewestChanges(int k, const vector<int>& a) {
    int n = (int)a.size(), changes = 0;
    for (int route = 0; route < k; route++) {
        vector<int> ends;
        int length = 0;
        for (int i = route; i < n; i += k) {
            auto it = lower_bound(ends.begin(), ends.end(), a[i]);
            if (it == ends.end()) ends.push_back(a[i]);
            else *it = a[i];
            length++;  // viz: place
        }
        changes += length - (int)ends.size();
    }
    return changes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << fewestChanges(k, a) << '\n';
    return 0;
}
