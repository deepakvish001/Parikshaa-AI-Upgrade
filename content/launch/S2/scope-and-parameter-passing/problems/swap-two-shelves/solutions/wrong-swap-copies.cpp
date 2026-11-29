#include <bits/stdc++.h>
using namespace std;

// Wrong: swapTwo gets copies of a[i] and a[j] (int x, int y, no &).
// It swaps its own copies and the caller's boxes never change.
void swapTwo(int x, int y) {
    int temp = x;
    x = y;
    y = temp;
}

void swapAt(vector<int>& a, int i, int j) {
    swapTwo(a[i], a[j]);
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
