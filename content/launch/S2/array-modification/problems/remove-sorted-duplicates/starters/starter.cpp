#include <bits/stdc++.h>
using namespace std;

// a is in non-decreasing order. Keep one copy of each value at the front of a, in order,
// and return how many you kept. a is a reference (&) to main's vector.
int removeDuplicates(vector<int>& a) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int m = removeDuplicates(a);
    string out = to_string(m) + "\n";
    for (int i = 0; i < m; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
