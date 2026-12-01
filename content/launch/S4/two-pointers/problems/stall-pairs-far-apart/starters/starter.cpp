#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> x(n);
    for (auto &v : x) cin >> v;
    int pairs = 0;
    // TODO: the largest number of disjoint pairs whose positions differ by at least d
    cout << pairs << "\n";
    return 0;
}
