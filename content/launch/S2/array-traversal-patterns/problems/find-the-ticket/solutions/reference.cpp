#include <bits/stdc++.h>
using namespace std;

// Linear search from box 0. Stop at the FIRST match and give its position (box + 1).
int findTicket(const vector<long long>& a, long long x) {
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] == x) {  // viz: check
            return i + 1;
        }
    }
    // Only after the loop: every box was checked and none matched.
    return -1;  // viz: missing
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        out += to_string(findTicket(a, x));
        out += '\n';
    }
    cout << out;
    return 0;
}
