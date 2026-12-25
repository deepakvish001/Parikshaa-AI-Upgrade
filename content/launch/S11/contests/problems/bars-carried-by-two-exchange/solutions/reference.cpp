#include <bits/stdc++.h>
using namespace std;

// a has n weights. Return the weights of the lightest-front row.
vector<int> lightestRow(int n, int limit, const vector<int>& a) {
    int low = *min_element(a.begin(), a.end());
    vector<int> movable;
    for (int x : a)
        if (x <= limit - low) movable.push_back(x);
    sort(movable.begin(), movable.end());
    vector<int> row;
    int used = 0;
    for (int x : a) {
        if (x <= limit - low) {
            row.push_back(movable[used++]);  // viz: put
        } else {
            row.push_back(x);  // viz: keep
        }
    }
    return row;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, limit;
    cin >> n >> limit;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<int> row = lightestRow(n, limit, a);
    for (int i = 0; i < n; i++) cout << row[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
