#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int best = -1;
    // TODO: find the length of the longest block with total exactly S (or keep -1)
    cout << best << '\n';
    return 0;
}
