#include <bits/stdc++.h>
using namespace std;

// Return the 1-based position of the first reading below 0, or 0 if there is none.
int firstNegative(const vector<int>& a) {
    // TODO: your code here
    return -1;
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
