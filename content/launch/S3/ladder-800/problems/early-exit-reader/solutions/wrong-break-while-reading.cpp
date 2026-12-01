#include <bits/stdc++.h>
using namespace std;

// Stops READING at the first failed mark: "the answer is known, why read more?". The
// marks after it stay in the input, and the next student reads them as his n and p.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, p;
        cin >> n >> p;
        int first = 0;
        for (int i = 1; i <= n; i++) {
            int x;
            cin >> x;
            if (x < p) {
                first = i;
                break;
            }
        }
        out += to_string(first) + "\n";
    }
    cout << out;
    return 0;
}
