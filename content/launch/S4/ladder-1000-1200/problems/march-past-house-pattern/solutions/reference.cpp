#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    const string pat = "AJP";
    int best = k;
    // The endless line can sit 3 ways under the row: child i (0-based) faces pat[(i + o) % 3].
    for (int o = 0; o < 3; o++) {
        int cnt = 0;  // viz: phase
        for (int i = 0; i < n; i++) {
            if (s[i] != pat[(i + o) % 3]) cnt++;                   // child i comes into the group
            if (i >= k && s[i - k] != pat[(i - k + o) % 3]) cnt--;  // child i - k leaves the group
            if (i >= k - 1) {
                // cnt = changes for children i - k + 1 .. i
                if (cnt < best) {  // viz: full
                    best = cnt;  // viz: better
                }
            }
        }
    }
    cout << best << "\n";
    return 0;
}
