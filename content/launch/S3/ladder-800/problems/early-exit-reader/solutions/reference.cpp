#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, p;
        cin >> n >> p;
        vector<int> marks(n);
        for (auto &x : marks) cin >> x;  // read ALL n marks first                // viz: skip
        int first = 0;
        for (int i = 0; i < n; i++) {
            if (marks[i] < p) {
                first = i + 1;
                break;  // safe: every mark of this student is already read
            }
        }
        out += to_string(first) + "\n";                                        // viz: answer
    }
    cout << out;
    return 0;
}
