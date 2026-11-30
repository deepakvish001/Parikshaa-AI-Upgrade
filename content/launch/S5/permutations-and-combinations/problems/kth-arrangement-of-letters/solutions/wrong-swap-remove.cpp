#include <bits/stdc++.h>
using namespace std;

// Wrong: removes the chosen letter the "fast" way, by moving the last letter into its
// place and popping. The pool is then no longer sorted, so the next block index points
// at the wrong letter.
string kthArrangement(string pool, long long k, const vector<long long>& fact) {
    int m = pool.size();
    if (m == 0) return "";
    long long block = fact[m - 1];
    int idx = (int)((k - 1) / block);
    char first = pool[idx];
    pool[idx] = pool[m - 1];
    pool.pop_back();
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
