#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n);
    for (auto &v : d) cin >> v;
    sort(d.begin(), d.end());   // the changes, smallest first
    vector<array<int, 3>> found;
    for (int i = 0; i + 2 < n; i++) {   // int, not size_t: n - 2 must not wrap
        if (i > 0 && d[i] == d[i - 1]) continue;   // this value was already the smallest of a triplet
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = d[i] + d[l] + d[r];
            if (s < 0) {
                l++;   // viz: up
            } else if (s > 0) {
                r--;   // viz: down
            } else {
                found.push_back({d[i], d[l], d[r]});   // viz: hit
                l++;
                r--;
                while (l < r && d[l] == d[l - 1]) l++;   // bound first
                while (l < r && d[r] == d[r + 1]) r--;
            }
        }
    }
    string out = to_string(found.size()) + "\n";
    for (auto &f : found) out += to_string(f[0]) + " " + to_string(f[1]) + " " + to_string(f[2]) + "\n";
    cout << out;
    return 0;
}
