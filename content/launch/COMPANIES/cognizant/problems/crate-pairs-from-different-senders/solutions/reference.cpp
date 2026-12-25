#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs i < j with s[i] != s[j] and w[i] + w[j] a multiple of k.
long long cratePairs(int k, const vector<int>& w, const vector<int>& s) {
    map<int, long long> everyone;
    map<pair<int, int>, long long> own;
    long long total = 0;
    for (size_t i = 0; i < w.size(); i++) {
        int r = w[i] % k;
        int need = (k - r) % k;
        total += everyone[need] - own[{s[i], need}];  // viz: match
        everyone[r]++;
        own[{s[i], r}]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> w(n), s(n);
    for (int& x : w) cin >> x;
    for (int& x : s) cin >> x;
    cout << cratePairs(k, w, s) << '\n';
    return 0;
}
