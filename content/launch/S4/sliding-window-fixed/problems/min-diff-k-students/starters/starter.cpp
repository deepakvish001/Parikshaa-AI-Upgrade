#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> h(n);
    for (auto &x : h) cin >> x;
    int best = 0;   // TODO: the smallest (tallest - shortest) over all teams of k students
    cout << best << '\n';
    return 0;
}
