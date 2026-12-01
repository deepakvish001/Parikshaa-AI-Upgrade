#include <bits/stdc++.h>
using namespace std;

// A real box of a has an index from 0 to n - 1. Check both ends.
bool isValidIndex(const vector<int>& a, int k) {
    int n = a.size();
    return k >= 0 && k < n;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int q;
    cin >> q;
    string out;
    while (q--) {
        int k;
        cin >> k;
        if (isValidIndex(a, k)) {
            out += to_string(a[k]) + '\n';  // viz: hit
        } else {
            out += "INVALID\n";  // viz: miss
        }
    }
    cout << out;
    return 0;
}
