#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> w(n);   // w[0..n-1], the weight of each packet
    for (auto &v : w) cin >> v;
    long long total = 0;
    // TODO: count the sets of 4 different packets i < j < k < l with total weight exactly t
    cout << total << "\n";
    return 0;
}
