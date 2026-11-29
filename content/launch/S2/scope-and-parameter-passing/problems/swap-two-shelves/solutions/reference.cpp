#include <bits/stdc++.h>
using namespace std;

// i and j are box numbers (0-based). a is a reference (&) to main's vector,
// so both changes reach the caller.
void swapAt(vector<int>& a, int i, int j) {
    int temp = a[i];  // viz: keep
    a[i] = a[j];
    a[j] = temp;      // viz: swap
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
