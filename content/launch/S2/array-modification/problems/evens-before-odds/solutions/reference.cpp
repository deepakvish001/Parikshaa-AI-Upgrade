#include <bits/stdc++.h>
using namespace std;

// A new array: every even value in its old order, then every odd value in its old order.
// x % 2 != 0 means odd, also for negative x (in C++ -3 % 2 is -1, not 1).
vector<int> evensFirst(const vector<int>& a) {
    int n = a.size();
    vector<int> b(n);
    int j = 0;
    for (int x : a) {
        if (x % 2 == 0) {
            b[j] = x;  // viz: even
            j++;
        }
    }
    for (int x : a) {
        if (x % 2 != 0) {
            b[j] = x;  // viz: odd
            j++;
        }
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
