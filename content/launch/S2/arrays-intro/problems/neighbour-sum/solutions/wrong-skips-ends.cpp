#include <bits/stdc++.h>
using namespace std;

// Wrong: to stay inside the array it skips the first and the last house. Their boxes keep
// the starting value 0, but each of them has one real neighbour.
vector<int> neighbourSum(const vector<int>& a) {
    int n = a.size();
    vector<int> b(n);
    for (int i = 1; i < n - 1; i++) {
        b[i] = a[i - 1] + a[i + 1];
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
    vector<int> b = neighbourSum(a);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(b[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
