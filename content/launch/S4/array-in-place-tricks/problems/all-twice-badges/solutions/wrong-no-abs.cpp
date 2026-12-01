#include <bits/stdc++.h>
using namespace std;

// Mistake: reads v = a[i] without abs(). Once the cell at i has been marked negative, v is
// negative and a[v - 1] is outside the vector (undefined behaviour): the repeat is missed,
// or garbage is read and written.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> twice;
    for (int i = 0; i < n; i++) {
        int v = a[i];
        if (a[v - 1] < 0) {
            twice.push_back(v);
        } else {
            a[v - 1] = -a[v - 1];
        }
    }
    sort(twice.begin(), twice.end());
    if (twice.empty()) {
        cout << "NONE\n";
    } else {
        for (size_t k = 0; k < twice.size(); k++) cout << twice[k] << (k + 1 < twice.size() ? ' ' : '\n');
    }
    return 0;
}
