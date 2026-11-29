#include <bits/stdc++.h>
using namespace std;

// Wrong: the counter is declared once, outside the test-case loop (here as a global),
// and never set back to 0. Test case 2 starts from test case 1's count, and so on.
int passedSoFar = 0;

int countPassing(const vector<int>& a, int p) {
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] >= p) passedSoFar++;
    }
    return passedSoFar;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, p;
        cin >> n >> p;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        cout << countPassing(a, p) << '\n';
    }
    return 0;
}
