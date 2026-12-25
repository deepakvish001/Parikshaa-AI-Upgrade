#include <bits/stdc++.h>
using namespace std;

long long maxStored(int k, const vector<long long>& parcels, const vector<long long>& lockers) {
    int stored = 0;
    long long waiting = 0;
    for (int i = 0; i < k; i++) {
        long long old = min(waiting, lockers[i]);
        long long own = min(parcels[i], lockers[i] - old);  // viz: size
        stored += old + own;
        waiting = parcels[i] - own;
    }
    return stored;
}

int main() {
    int k;
    cin >> k;
    vector<long long> parcels(k), lockers(k);
    for (auto& x : parcels) cin >> x;
    for (auto& x : lockers) cin >> x;
    cout << maxStored(k, parcels, lockers) << '\n';
    return 0;
}
