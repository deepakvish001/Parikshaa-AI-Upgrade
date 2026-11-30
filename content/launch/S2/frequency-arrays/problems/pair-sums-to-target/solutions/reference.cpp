#include <bits/stdc++.h>
using namespace std;

// The count array needs one box per value from 0 to the largest value: top + 1 boxes.
// The answer can pass 2^31 - 1 (about 5 * 10^9 pairs), so it is a long long.
long long countPairs(const vector<int>& a, int target) {
    int top = 0;
    for (int x : a)
        if (x > top) top = x;
    vector<int> cnt(top + 1, 0);  // cnt[v] = how many cards BEFORE this one show v
    long long pairs = 0;
    for (int x : a) {
        int need = target - x;
        if (need >= 0 && need <= top) {
            pairs += cnt[need];  // viz: partner
        }
        cnt[x]++;  // viz: add
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << countPairs(a, target) << '\n';
    return 0;
}
