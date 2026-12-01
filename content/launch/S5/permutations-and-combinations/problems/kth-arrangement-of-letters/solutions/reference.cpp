#include <bits/stdc++.h>
using namespace std;

// pool is a sorted string of different letters, 1 <= k <= pool.size()!.
// Returns the k-th arrangement (1-based) of these letters in dictionary order.
// fact[m] = m! fits in long long for m <= 20.
string kthArrangement(string pool, long long k, const vector<long long>& fact) {
    int m = pool.size();
    if (m == 0) {
        return "";  // viz: base
    }
    long long block = fact[m - 1];
    int idx = (int)((k - 1) / block);
    char first = pool[idx];  // viz: pick
    pool.erase(pool.begin() + idx);
    return first + kthArrangement(pool, k - idx * block, fact);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<long long> fact(21, 1);
    for (int i = 1; i <= 20; i++) fact[i] = fact[i - 1] * i;
    int t;
    cin >> t;
    string res;
    while (t--) {
        string s;
        long long k;
        cin >> s >> k;
        sort(s.begin(), s.end());
        res += kthArrangement(s, k, fact);
        res += '\n';
    }
    cout << res;
    return 0;
}
