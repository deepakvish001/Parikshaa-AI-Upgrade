#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    unordered_map<long long, int> cnt;   // code -> how many badges so far carry it
    cnt.reserve(2 * n + 1);
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        long long need = a[i] ^ x;   // the only code that pairs with a[i]
        auto it = cnt.find(need);
        pairs += (it == cnt.end() ? 0 : it->second);   // viz: look
        cnt[a[i]]++;
    }
    cout << pairs << "\n";
    return 0;
}
