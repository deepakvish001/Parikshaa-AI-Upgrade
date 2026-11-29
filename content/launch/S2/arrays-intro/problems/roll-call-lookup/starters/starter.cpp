#include <bits/stdc++.h>
using namespace std;

// Return the mark of roll number r. Rolls start at 1, boxes of a start at 0.
int markOf(const vector<int>& a, int r) {
    // TODO: your code here
    return 0;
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
        int r;
        cin >> r;
        out += to_string(markOf(a, r)) + '\n';
    }
    cout << out;
    return 0;
}
