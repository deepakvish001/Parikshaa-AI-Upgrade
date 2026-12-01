#include <bits/stdc++.h>
using namespace std;

// Mistake: counts f * (f - 1) for each group, which is every ORDERED pair (i, j) and (j, i).
// Each clash is counted 2 times; the division by 2 is missing.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<long long, long long> freq;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        freq[x]++;
    }
    long long pairs = 0;
    for (auto &p : freq) pairs += p.second * (p.second - 1);
    cout << pairs << "\n";
    return 0;
}
