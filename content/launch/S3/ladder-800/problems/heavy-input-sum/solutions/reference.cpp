#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int truck = 0; truck < t; truck++) {
        int n;
        cin >> n;
        long long total = 0;
        for (int i = 0; i < n; i++) {
            int w;
            cin >> w;
            total += w;                                                        // viz: add
        }
        if (truck > 0) out += ' ';  // a space BETWEEN totals, not a newline
        out += to_string(total);                                               // viz: answer
    }
    out += '\n';
    cout << out;
    return 0;
}
