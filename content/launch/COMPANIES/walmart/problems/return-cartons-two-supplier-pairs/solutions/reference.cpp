#include <bits/stdc++.h>
using namespace std;

long long mergeablePairs(int n, int k, const vector<int>& units, const vector<int>& supplier) {
    map<int, int> byRest;
    map<pair<int, int>, int> byBoth;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int rest = units[i] % k;
        int need = (k - rest) % k;
        total += byRest[need] - byBoth[{need, supplier[i]}];  // viz: count
        byRest[rest]++;
        byBoth[{rest, supplier[i]}]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> units(n), supplier(n);
    for (int& x : units) cin >> x;
    for (int& x : supplier) cin >> x;
    cout << mergeablePairs(n, k, units, supplier) << '\n';
    return 0;
}
