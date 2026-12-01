#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> w(n + 1);   // w[1..n]: the weight of the parcel at each position
    for (int i = 1; i <= n; i++) cin >> w[i];
    string out;
    // TODO: the positions of the k lightest parcels, in increasing order
    cout << out << '\n';
    return 0;
}
