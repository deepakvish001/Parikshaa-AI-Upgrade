#include <bits/stdc++.h>
using namespace std;

// A fresh counter for every call, so every test case starts from 0.
int countPassing(const vector<int>& a, int p) {
    int count = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] >= p) {
            count++;  // viz: pass
        }
    }
    return count;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, p;
        cin >> n >> p;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        out += to_string(countPassing(a, p));
        out += '\n';
    }
    cout << out;
    return 0;
}
