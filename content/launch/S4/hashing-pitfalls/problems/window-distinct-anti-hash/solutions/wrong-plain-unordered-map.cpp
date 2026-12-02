#include <bits/stdc++.h>
using namespace std;

// The right sliding window, but with the default std::hash<long long>, which is the identity.
// Card numbers that are all multiples of the bucket count share 1 bucket, and both the inserts
// and the erases walk that chain.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    unordered_map<long long, int> cnt;
    string out;
    for (int i = 0; i < n; i++) {
        cnt[a[i]]++;
        if (i >= w) {
            auto it = cnt.find(a[i - w]);
            if (--it->second == 0) cnt.erase(it);
        }
        if (i >= w - 1) {
            out += to_string(cnt.size());
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
