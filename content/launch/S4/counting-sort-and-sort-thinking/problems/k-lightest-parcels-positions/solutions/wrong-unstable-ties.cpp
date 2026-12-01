#include <bits/stdc++.h>
using namespace std;

// Bug: sorts the positions with std::sort by weight only. std::sort is not stable, so among
// parcels of equal weight it can put a larger position first, and at the cut it may load
// the wrong one of 2 equally heavy parcels.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> w(n + 1);
    for (int i = 1; i <= n; i++) cin >> w[i];
    vector<int> idx(n);
    for (int i = 0; i < n; i++) idx[i] = i + 1;
    sort(idx.begin(), idx.end(), [&](int p, int q) { return w[p] < w[q]; });
    vector<char> take(n + 1, 0);
    for (int j = 0; j < k; j++) take[idx[j]] = 1;
    string out;
    for (int p = 1; p <= n; p++) {
        if (take[p]) {
            if (!out.empty()) out += ' ';
            out += to_string(p);
        }
    }
    cout << out << '\n';
    return 0;
}
