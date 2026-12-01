#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        int odd = 0;
        for (int i = 0; i < n; i++) {
            long long x;
            cin >> x;
            // x % 2 is -1 for a negative odd x in C++, so test "!= 0", not "== 1".
            if (x % 2 != 0) odd++;
        }
        bool ok = odd >= 2 && odd % 2 == 0;                                    // viz: count
        out += ok ? "YES\n" : "NO\n";                                          // viz: answer
    }
    cout << out;
    return 0;
}
