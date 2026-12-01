#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> t(n);   // t[0..n-1], the readings minute by minute
    for (int i = 0; i < n; i++) cin >> t[i];
    int best = 0;
    // TODO: the longest stretch of minutes whose highest minus lowest reading is at most k
    cout << best << '\n';
    return 0;
}
