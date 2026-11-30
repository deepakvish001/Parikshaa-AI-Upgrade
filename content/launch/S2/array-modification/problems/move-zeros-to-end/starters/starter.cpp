#include <bits/stdc++.h>
using namespace std;

// Move every 0 in a to the end, keeping the other values in their old order.
// a is a reference (&) to main's vector: change it in place, return nothing.
void moveZerosToEnd(vector<int>& a) {
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    moveZerosToEnd(a);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
