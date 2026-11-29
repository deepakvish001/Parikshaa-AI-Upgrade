#include <bits/stdc++.h>
using namespace std;

// Stop at the first reading below 0. Zero is not negative.
int firstNegative(const vector<int>& a) {
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] < 0) {  // viz: check
            return i + 1;  // viz: found
        }
    }
    return 0;  // viz: none
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        out += to_string(firstNegative(a));
        out += '\n';
    }
    cout << out;
    return 0;
}
