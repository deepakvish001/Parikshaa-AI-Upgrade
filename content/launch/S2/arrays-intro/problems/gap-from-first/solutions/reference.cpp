#include <bits/stdc++.h>
using namespace std;

// A new array of the same size. Box i gets a[i] minus the first day's delay a[0].
vector<int> gapFromFirst(const vector<int>& a) {
    int n = a.size();
    vector<int> b(n);
    for (int i = 0; i < n; i++) {
        b[i] = a[i] - a[0];  // viz: gap
    }
    return b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> b = gapFromFirst(a);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(b[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
