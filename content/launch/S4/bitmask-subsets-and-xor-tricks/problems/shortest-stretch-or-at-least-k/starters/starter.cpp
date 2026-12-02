#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        int best = 0;   // TODO: the shortest stretch with OR >= k, or -1
        out += to_string(best);
        out += '\n';
    }
    cout << out;
    return 0;
}
