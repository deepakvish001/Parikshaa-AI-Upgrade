#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);   // the card numbers
    for (auto &v : a) cin >> v;
    // TODO: the longest chain after buying at most 1 new card
    int best = 0;
    cout << best << "\n";
    return 0;
}
