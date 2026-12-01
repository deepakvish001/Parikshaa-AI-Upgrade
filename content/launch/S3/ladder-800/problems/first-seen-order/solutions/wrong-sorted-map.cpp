#include <bits/stdc++.h>
using namespace std;

// WRONG: counts with std::map and prints by walking the map. std::map keeps its keys
// SORTED by number, so the members come out smallest first, not in the order of their
// first can. Right only when the members happened to arrive in increasing order.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        map<int, int> cnt;
        for (int i = 0; i < n; i++) {
            int x;
            cin >> x;
            cnt[x]++;
        }
        string a, b;
        for (auto &[x, c] : cnt) {
            a += (a.empty() ? "" : " ") + to_string(x);
            b += (b.empty() ? "" : " ") + to_string(c);
        }
        out += to_string(cnt.size()) + "\n" + a + "\n" + b + "\n";
    }
    cout << out;
    return 0;
}
