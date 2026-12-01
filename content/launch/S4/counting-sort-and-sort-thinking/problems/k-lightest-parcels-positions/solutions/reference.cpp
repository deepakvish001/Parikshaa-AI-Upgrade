#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    // (weight, position) pairs: sorting them puts lighter first, and on equal weight the smaller position first.
    vector<pair<long long, int>> pairs(n);
    for (int i = 0; i < n; i++) {
        cin >> pairs[i].first;
        pairs[i].second = i + 1;
    }
    sort(pairs.begin(), pairs.end());
    vector<char> take(n + 1, 0);   // take[p]: does parcel p go on the van?
    for (int j = 0; j < k; j++) {
        int p = pairs[j].second;
        take[p] = 1;   // viz: pick
    }
    // Walk the shelf from position 1 to n, so the positions come out in increasing order.
    string out;
    for (int p = 1; p <= n; p++) {
        if (take[p]) {
            if (!out.empty()) out += ' ';
            out += to_string(p);   // viz: emit
        }
    }
    out += '\n';
    cout << out;
    return 0;
}
