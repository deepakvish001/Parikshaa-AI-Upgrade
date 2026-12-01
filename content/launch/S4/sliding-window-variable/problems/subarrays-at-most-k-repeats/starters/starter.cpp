#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> c(n);
    for (auto &x : c) cin >> x;
    long long total = 0;
    // TODO: count the blocks in which no colour appears more than k times
    cout << total << '\n';
    return 0;
}
