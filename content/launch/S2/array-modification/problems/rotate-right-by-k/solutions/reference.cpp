#include <bits/stdc++.h>
using namespace std;

// A new array: after k hours, the song from slot i is k slots further on (wrapping at the end).
vector<int> rotateRight(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> b(n);
    k = k % n;  // viz: reduce
    for (int i = 0; i < n; i++) {
        b[(i + k) % n] = a[i];  // viz: place
    }
    return b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> b = rotateRight(a, k);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(b[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
