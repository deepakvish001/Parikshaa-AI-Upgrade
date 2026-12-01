#include <bits/stdc++.h>
using namespace std;

// A new array of the same size. Box i gets the left neighbour plus the right neighbour;
// a neighbour that does not exist counts as 0.
vector<int> neighbourSum(const vector<int>& a) {
    int n = a.size();
    vector<int> b(n);
    for (int i = 0; i < n; i++) {
        int left = 0;
        if (i > 0) left = a[i - 1];
        int right = 0;
        if (i < n - 1) right = a[i + 1];
        b[i] = left + right;  // viz: sum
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
