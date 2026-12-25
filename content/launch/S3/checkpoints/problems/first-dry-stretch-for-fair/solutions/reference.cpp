#include <bits/stdc++.h>
using namespace std;

int fairStart(int n, int k, const string& s) {
    int run = 0;
    for (int i = 0; i < n; i++) {
        run = s[i] == 'R' ? 0 : run + 1;  // viz: day
        if (run == k) return i - k + 2;
    }
    return -1;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        string s;
        cin >> n >> k >> s;
        cout << fairStart(n, k, s) << '\n';
    }
    return 0;
}
