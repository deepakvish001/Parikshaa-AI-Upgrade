#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    string out;
    // Pass i (0-based) puts the lightest jar of places i .. n - 1 at place i. n - 1 passes in all.
    for (int i = 0; i < n - 1; i++) {
        int m = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[m]) m = j;  // strictly lighter: on a tie the leftmost lightest stays chosen
        }
        swap(a[i], a[m]);  // viz: pick
        for (int k = 0; k < n; k++) {
            if (k > 0) out += ' ';
            out += to_string(a[k]);
        }
        out += '\n';  // viz: line
    }
    cout << out;
    return 0;
}
