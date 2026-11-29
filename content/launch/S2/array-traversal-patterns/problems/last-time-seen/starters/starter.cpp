#include <bits/stdc++.h>
using namespace std;

// Return the 1-based position of the last reading equal to x, or -1 if x is not in a.
int lastPosition(const vector<int>& a, int x) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    string out;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        out += to_string(lastPosition(a, x));
        out += '\n';
    }
    cout << out;
    return 0;
}
