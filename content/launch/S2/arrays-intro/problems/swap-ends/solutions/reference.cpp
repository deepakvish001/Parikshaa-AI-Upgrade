#include <bits/stdc++.h>
using namespace std;

// Swap the first and the last box. temp keeps a copy of box 0 so it is not lost.
void swapEnds(vector<int>& a) {
    int n = a.size();
    int temp = a[0];      // viz: keep
    a[0] = a[n - 1];      // viz: first
    a[n - 1] = temp;      // viz: last
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];  // viz: read
    swapEnds(a);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
