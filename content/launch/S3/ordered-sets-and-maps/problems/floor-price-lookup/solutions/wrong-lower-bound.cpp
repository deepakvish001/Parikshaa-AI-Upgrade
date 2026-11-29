#include <bits/stdc++.h>
using namespace std;

// Bug: lower_bound(b) is the first price >= b, the smallest price that does NOT fit when it
// is bigger than b. In the first sample a budget of 300 gets 499 instead of 250.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    set<int> shelf;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        shelf.insert(x);
    }
    string out;
    for (int j = 0; j < q; j++) {
        int b;
        cin >> b;
        auto it = shelf.lower_bound(b);
        if (it == shelf.end()) out += "NONE\n";
        else out += to_string(*it) + '\n';
    }
    cout << out;
    return 0;
}
