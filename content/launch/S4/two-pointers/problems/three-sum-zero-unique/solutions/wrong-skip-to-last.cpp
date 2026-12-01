#include <bits/stdc++.h>
using namespace std;

// Bug: skips duplicates of the fixed value forward, so it fixes the LAST copy of each value.
// The other copies are then gone, and a triplet that uses the value twice, like -1 -1 2, is
// never found.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n);
    for (auto &v : d) cin >> v;
    sort(d.begin(), d.end());
    vector<array<int, 3>> found;
    for (int i = 0; i + 2 < n; i++) {
        if (i + 1 < n && d[i] == d[i + 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = d[i] + d[l] + d[r];
            if (s < 0) {
                l++;
            } else if (s > 0) {
                r--;
            } else {
                found.push_back({d[i], d[l], d[r]});
                l++;
                r--;
                while (l < r && d[l] == d[l - 1]) l++;
                while (l < r && d[r] == d[r + 1]) r--;
            }
        }
    }
    string out = to_string(found.size()) + "\n";
    for (auto &f : found) out += to_string(f[0]) + " " + to_string(f[1]) + " " + to_string(f[2]) + "\n";
    cout << out;
    return 0;
}
