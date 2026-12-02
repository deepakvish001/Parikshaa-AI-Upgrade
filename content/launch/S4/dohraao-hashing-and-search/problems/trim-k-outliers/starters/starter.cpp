#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int g;
    long long k;
    cin >> g >> k;
    vector<pair<long long, long long>> groups(g);   // (reading, count)
    for (auto& [x, c] : groups) cin >> x >> c;
    long long best = 0;
    // TODO: remove exactly k readings so that the largest minus the smallest kept reading is as small as possible
    cout << best << "\n";
    return 0;
}
