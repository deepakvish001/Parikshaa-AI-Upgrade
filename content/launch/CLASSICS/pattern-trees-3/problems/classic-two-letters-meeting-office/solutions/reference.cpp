#include <bits/stdc++.h>
using namespace std;

// up[i] is the office above office i, or 0; up is indexed 1..n. Return the first shared office, or 0.
int meetingOffice(const vector<int>& up, int a, int b) {
    int x = a, y = b;
    while (x != y) {
        x = x ? up[x] : b, y = y ? up[y] : a;  // viz: step
    }
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> up(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> up[i];
    while (q--) {
        int a, b;
        cin >> a >> b;
        cout << meetingOffice(up, a, b) << '\n';
    }
    return 0;
}
