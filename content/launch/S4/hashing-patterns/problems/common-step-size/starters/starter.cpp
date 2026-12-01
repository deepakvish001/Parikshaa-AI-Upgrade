#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> b(n);
    for (auto &x : b) cin >> x;
    long long best = 0;
    int bestCnt = 0;
    // TODO: find the most common change b[i + 1] - b[i] (the smaller one on a tie) and its count
    cout << best << " " << bestCnt << "\n";
    return 0;
}
