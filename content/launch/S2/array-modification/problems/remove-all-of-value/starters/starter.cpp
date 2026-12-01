#include <bits/stdc++.h>
using namespace std;

// Remove every x from a in place: move the kept values to the front, in order,
// and return how many you kept. a is a reference (&) to main's vector.
int removeAll(vector<int>& a, int x) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, x;
    cin >> n >> x;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int m = removeAll(a, x);
    string out = to_string(m) + "\n";
    for (int i = 0; i < m; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
