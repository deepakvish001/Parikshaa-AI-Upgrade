#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs from different lanes whose sum is a multiple of k.
long long countPairs(int n, int k, const vector<int>& qty, const vector<int>& lane) {
    map<int, int> every;
    map<pair<int, int>, int> own;
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        int r = qty[i] % k;
        int want = (k - r) % k;
        pairs += every[want] - own[{lane[i], want}];  // viz: order
        every[r]++;
        own[{lane[i], r}]++;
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
