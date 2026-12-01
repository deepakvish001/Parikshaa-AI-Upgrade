#include <bits/stdc++.h>
using namespace std;

// WRONG (too slow): a count table for every colour 1..10^6, cleared in full for every test.
// With t = 10^4 tests that is 10^10 cells cleared, however small each test is.
static int cnt[1000001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        memset(cnt, 0, sizeof cnt);
        vector<int> c(n);
        for (auto &x : c) { cin >> x; cnt[x]++; }
        int top = 0, ways = 0;
        for (int v = 1; v <= 1000000; v++) {
            if (cnt[v] > top) { top = cnt[v]; ways = 1; }
            else if (cnt[v] > 0 && cnt[v] == top) ways++;
        }
        out += to_string(n - top) + " " + to_string(ways) + "\n";
    }
    cout << out;
    return 0;
}
