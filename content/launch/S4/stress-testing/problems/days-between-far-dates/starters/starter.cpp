#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long d1, m1, y1, d2, m2, y2;
        cin >> d1 >> m1 >> y1 >> d2 >> m2 >> y2;
        long long ans = 0;   // TODO: the number of days between the 2 dates
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
