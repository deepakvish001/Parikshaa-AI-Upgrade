#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs from different lanes whose sum is a multiple of k.
long long countPairs(int n, int k, const vector<int>& qty, const vector<int>& lane) {
    unordered_map<int, long long> every;
    map<int, vector<int>> inLane;
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        int r = qty[i] % k;
        int want = (k - r) % k;
        pairs += every[want];
        vector<int>& same = inLane[lane[i]];
        for (int other : same) pairs -= other == want;  // quadratic when one lane is large
        every[r]++;
        same.push_back(r);
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> qty(n), lane(n);
    for (int i = 0; i < n; i++) cin >> qty[i] >> lane[i];
    cout << countPairs(n, k, qty, lane) << '\n';
    return 0;
}
