#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Card v owns index v - 1. The first scan of v makes a[v - 1] negative. A later scan that
    // finds a[v - 1] already negative is the second scan of v. Read every card with abs().
    vector<int> twice;
    for (int i = 0; i < n; i++) {
        int v = abs(a[i]);
        if (a[v - 1] < 0) {
            twice.push_back(v);  // viz: twice
        } else {
            a[v - 1] = -a[v - 1];  // viz: mark
        }
    }
    // The repeats were found in scan order; the answer wants increasing order.
    sort(twice.begin(), twice.end());
    string out;
    for (size_t k = 0; k < twice.size(); k++) {
        if (k) out += ' ';
        out += to_string(twice[k]);
    }
    if (out.empty()) out = "NONE";
    out += '\n';
    cout << out;
    return 0;
}
