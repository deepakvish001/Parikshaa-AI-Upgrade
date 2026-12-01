#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n);   // d[0..n-1], the change of each day
    for (auto &v : d) cin >> v;
    vector<array<int, 3>> found;
    // TODO: put every different triplet x <= y <= z with x + y + z = 0 into found, in sorted order
    string out = to_string(found.size()) + "\n";
    for (auto &f : found) out += to_string(f[0]) + " " + to_string(f[1]) + " " + to_string(f[2]) + "\n";
    cout << out;
    return 0;
}
