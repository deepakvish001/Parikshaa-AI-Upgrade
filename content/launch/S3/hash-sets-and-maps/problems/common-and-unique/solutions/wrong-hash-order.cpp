#include <bits/stdc++.h>
using namespace std;

// Bug: the 3 lists have the right ids, but they are printed in the order the unordered_sets
// hand them out. That order depends on the buckets, not on the ids, so it is usually not
// increasing.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    unordered_set<int> sa, sb;
    for (int i = 0, x; i < n; i++) { cin >> x; sa.insert(x); }
    for (int i = 0, x; i < m; i++) { cin >> x; sb.insert(x); }
    vector<int> both, onlyA, onlyB;
    for (int x : sa) (sb.count(x) ? both : onlyA).push_back(x);
    for (int x : sb) if (!sa.count(x)) onlyB.push_back(x);
    string out;
    for (auto* ids : {&both, &onlyA, &onlyB}) {
        out += to_string(ids->size());
        for (int x : *ids) out += ' ' + to_string(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
