#include <bits/stdc++.h>
using namespace std;

// Return a new array: the playlist after k hours (rotate a right by k).
// a is const: do not change it. k can be much bigger than a.size().
vector<int> rotateRight(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> b(n);
    // TODO: your code here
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
