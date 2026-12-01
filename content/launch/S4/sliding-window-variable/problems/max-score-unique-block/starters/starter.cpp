#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    long long best = 0;
    // TODO: find the largest total of a block in which no value repeats
    cout << best << '\n';
    return 0;
}
