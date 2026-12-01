#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long m, r;
    cin >> n >> k >> m >> r;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    int count = 0;
    // TODO: count the windows of k days in a row whose total leaves remainder r when divided by m
    cout << count << '\n';
    return 0;
}
