#include <bits/stdc++.h>
using namespace std;

long long bestEarning(int n, int diesel, const vector<int>& catches) {
    long long harbour = 0, sea = -1000000000000LL;
    for (int i = 0; i < n; i++) {
        long long newHarbour = max(harbour, sea);
        long long newSea = max(sea, (long long)-diesel) + catches[i];
        harbour = newHarbour, sea = newSea;  // viz: day
    }
    return max(harbour, sea);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, diesel;
    cin >> n >> diesel;
    vector<int> catches(n);
    for (int& v : catches) cin >> v;
    cout << bestEarning(n, diesel, catches) << '\n';
    return 0;
}
