#include <bits/stdc++.h>
using namespace std;

// Bug: x + y >= z. When x + y equals z the 3 rods lie flat on 1 line: that is not a triangle.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    sort(a.begin(), a.end());
    string out = "NO\n";
    for (int i = n - 1; i >= 2; i--) {
        long long x = a[i - 2], y = a[i - 1], z = a[i];
        if (x + y >= z) {
            out = "YES\n" + to_string(x) + " " + to_string(y) + " " + to_string(z) + "\n";
            break;
        }
    }
    cout << out;
    return 0;
}
