#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long p;
    cin >> n >> p;
    vector<long long> a(n);
    long long total = 0;   // up to 2 * 10^14: needs 64 bits
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        total += a[i];
    }
    long long need = total % p;   // the cut must leave this remainder behind
    if (need == 0) {
        cout << 0 << '\n';
        return 0;
    }
    unordered_map<long long, int> last;   // residue of a prefix -> the LAST prefix length with it
    last.reserve(2 * n + 2);
    last[0] = 0;
    long long pre = 0;
    int best = n;   // n stands for "only the whole array works"
    for (int j = 1; j <= n; j++) {
        pre = (pre + a[j - 1]) % p;
        long long want = ((pre - need) % p + p) % p;
        auto it = last.find(want);
        if (it != last.end() && j - it->second < best) {
            best = j - it->second;   // viz: better
        }
        last[pre] = j;   // viz: day
    }
    cout << (best < n ? best : -1) << '\n';
    return 0;
}
