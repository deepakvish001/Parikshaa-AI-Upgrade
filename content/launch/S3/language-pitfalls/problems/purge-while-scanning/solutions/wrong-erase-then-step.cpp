#include <bits/stdc++.h>
using namespace std;

// Bug: v.erase(it) without it = v.erase(it), and then ++it as usual. After the erase, `it` is
// invalid (undefined behaviour); with GCC on a vector it ends up on the photo that slid into
// its place, and ++it skips that photo, so it is never checked.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    for (auto it = v.begin(); it != v.end(); ++it) {
        if (*it < t || (it != v.begin() && *prev(it) == *it)) v.erase(it);
    }
    string out = to_string(v.size()) + '\n';
    if (v.empty()) out += "NONE";
    for (size_t i = 0; i < v.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(v[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
