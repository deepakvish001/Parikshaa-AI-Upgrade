#include <bits/stdc++.h>
using namespace std;

// Exchange the counts in box i and box j (0-based) of the caller's vector a.
// a is a reference (&), so change a[i] and a[j] directly. Return nothing.
void swapAt(vector<int>& a, int i, int j) {
    // TODO: your code here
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
    while (q--) {
        int i, j;
        cin >> i >> j;
        swapAt(a, i - 1, j - 1);
    }
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
