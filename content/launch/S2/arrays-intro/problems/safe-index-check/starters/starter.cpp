#include <bits/stdc++.h>
using namespace std;

// Return true if k is the index of a real box of a, else false.
bool isValidIndex(const vector<int>& a, int k) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int q;
    cin >> q;
    string out;
    while (q--) {
        int k;
        cin >> k;
        if (isValidIndex(a, k)) {
            out += to_string(a[k]) + '\n';
        } else {
            out += "INVALID\n";
        }
    }
    cout << out;
    return 0;
}
