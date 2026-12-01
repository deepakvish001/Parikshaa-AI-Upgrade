#include <bits/stdc++.h>
using namespace std;

// stable_sort keeps the input order of elements that compare equal. The comparator looks only at
// the class, so 2 children of the same class are "equal" and stay in the order they came in.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<string, int>> p(n);
    for (auto& q : p) cin >> q.first >> q.second;
    stable_sort(p.begin(), p.end(), [](const pair<string, int>& x, const pair<string, int>& y) {
        return x.second < y.second;
    });                                                                        // viz: sorted
    string out;
    for (int i = 0; i < n; i++) {
        out += p[i].first + ' ' + to_string(p[i].second) + '\n';               // viz: put
    }
    cout << out;
    return 0;
}
