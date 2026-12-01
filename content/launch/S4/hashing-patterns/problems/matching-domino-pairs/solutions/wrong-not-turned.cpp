#include <bits/stdc++.h>
using namespace std;

// Bug: forgets to turn the tile. (3, 5) and (5, 3) get different keys, so a match that needs
// one tile turned round is never counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<long long, int> cnt;
    cnt.reserve(2 * n + 1);
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        long long a, b;
        cin >> a >> b;
        long long key = a * 1000000001LL + b;
        pairs += cnt[key];
        cnt[key]++;
    }
    cout << pairs << "\n";
    return 0;
}
