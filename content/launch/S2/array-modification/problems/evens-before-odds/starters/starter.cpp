#include <bits/stdc++.h>
using namespace std;

// Return a new array: every even value of a in its old order, then every odd value
// in its old order. main prints the array you return.
vector<int> evensFirst(const vector<int>& a) {
    int n = a.size();
    vector<int> b(n);
    // TODO: your code here
    return b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> b = evensFirst(a);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(b[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
