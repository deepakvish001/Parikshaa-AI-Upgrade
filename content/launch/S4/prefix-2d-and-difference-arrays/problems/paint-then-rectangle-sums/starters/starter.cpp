#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, q;
    cin >> n >> m >> k >> q;
    // TODO: prepare what you need for the throws here
    for (int t = 0; t < k; t++) {
        int r1, c1, r2, c2;
        long long v;
        cin >> r1 >> c1 >> r2 >> c2 >> v;
        // TODO: record the throw
    }
    // TODO: build what the questions need
    string out;
    for (int t = 0; t < q; t++) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        long long ans = 0;   // TODO: the paint on rows r1..r2, columns c1..c2
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
