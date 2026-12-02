#include <bits/stdc++.h>
using namespace std;

// Mistake: sees that equal codes must not count and subtracts their pairs, but only once. Each
// pair of equal codes was counted once for every one of the L hidden places, so L - 1 copies of
// it are still in the answer.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<string> codes(n);
    for (auto& c : codes) cin >> c;
    long long total = 0;
    for (int p = 0; p < L; p++) {
        map<string, long long> cnt;
        for (const string& c : codes) {
            string key = c;
            key[p] = '*';
            cnt[key]++;
        }
        for (auto& kv : cnt) total += kv.second * (kv.second - 1) / 2;
    }
    map<string, long long> same;
    for (const string& c : codes) same[c]++;
    for (auto& kv : same) total -= kv.second * (kv.second - 1) / 2;
    cout << total << "\n";
    return 0;
}
