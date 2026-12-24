#include <bits/stdc++.h>
using namespace std;

int firstBad(int m, const vector<int>& seen, int t) {
    int low = 0, high = 1000001;
    bool found = false;
    for (int i = 0; i < m; i++) {
        int x = seen[i];
        if (found || x <= low || x >= high) {  // viz: note
            return i + 1;
        }
        if (x < t) low = x;
        else if (x > t) high = x;
        else found = true;
    }
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, t;
    cin >> m >> t;
    vector<int> seen(m);
    for (int& x : seen) cin >> x;
    cout << firstBad(m, seen, t) << '\n';
    return 0;
}
