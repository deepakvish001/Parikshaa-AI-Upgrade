#include <bits/stdc++.h>
using namespace std;

// Mistake: uses s % k as the remainder. In C++ a negative value gives a negative remainder
// (-1 % 4 == -1), so -1 is stored under -1 while its partners look for 3, and pairs are lost.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, long long> cnt;
    long long pairs = 0;
    for (int j = 0; j < n; j++) {
        long long v;
        cin >> v;
        long long r = v % k;
        long long need = (k - r) % k;
        auto it = cnt.find(need);
        if (it != cnt.end()) pairs += it->second;
        cnt[r]++;
    }
    cout << pairs << "\n";
    return 0;
}
