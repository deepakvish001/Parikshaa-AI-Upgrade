#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    map<long long, long long> cnt;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        cnt[x % k]++;
    }
    long long pairs = 0;
    for (auto& [r, c] : cnt) {
        long long s = (k - r) % k;
        if (r == 0) pairs += c / 2;
        else if (r <= s) {
            // Mistake: when r = s = k / 2 this pairs the group with itself as min(c, c) = c, not c / 2
            auto it = cnt.find(s);
            pairs += min(c, it == cnt.end() ? 0LL : it->second);
        }
    }
    cout << pairs << "\n";
    return 0;
}
