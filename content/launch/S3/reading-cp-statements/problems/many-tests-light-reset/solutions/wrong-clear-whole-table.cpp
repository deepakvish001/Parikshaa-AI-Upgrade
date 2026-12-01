#include <bits/stdc++.h>
using namespace std;

// Bug: correct answers, but before every bus it clears the WHOLE table of
// 10^6 + 1 ints with memset: 4 MB per bus. With 10^5 buses that is about
// 4 * 10^11 bytes written, far beyond 1 second.
static int cnt[1000001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        memset(cnt, 0, sizeof(cnt));
        int n;
        cin >> n;
        int best_v = 0, best_c = 0;
        for (int i = 0; i < n; i++) {
            int x;
            cin >> x;
            int c = ++cnt[x];
            if (c > best_c || (c == best_c && x < best_v)) {
                best_v = x;
                best_c = c;
            }
        }
        out += to_string(best_v) + " " + to_string(best_c) + "\n";
    }
    cout << out;
    return 0;
}
