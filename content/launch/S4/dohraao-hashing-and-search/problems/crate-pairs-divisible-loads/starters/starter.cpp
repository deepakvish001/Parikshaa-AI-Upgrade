#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    long long pairs = 0;
    // TODO: the largest number of pairs whose total load is a multiple of k
    cout << pairs << "\n";
    return 0;
}
