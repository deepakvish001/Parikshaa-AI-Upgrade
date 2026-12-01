#include <bits/stdc++.h>
using namespace std;

// Bug: stores pre[r] in the map BEFORE looking up pre[r] - k. When k = 0 the lookup finds day r
// itself and prints the empty stretch "r + 1 r"; it also never finds a real stretch starting at r.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, int> last;
    last[0] = 0;
    long long pre = 0;
    for (int r = 1; r <= n; r++) {
        long long x;
        cin >> x;
        pre += x;
        last[pre] = r;
        auto it = last.find(pre - k);
        if (it != last.end()) {
            cout << it->second + 1 << " " << r << "\n";
            return 0;
        }
    }
    cout << -1 << "\n";
    return 0;
}
