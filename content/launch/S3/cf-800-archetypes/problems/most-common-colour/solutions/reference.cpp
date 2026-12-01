#include <bits/stdc++.h>
using namespace std;

// Sort, then count each run of equal colours. top = the largest count,
// ways = how many colours reach it. The fewest repaints are n - top.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n;
        cin >> n;
        vector<int> c(n);
        for (auto &x : c) cin >> x;
        sort(c.begin(), c.end());
        int top = 0, ways = 0, run = 0;
        for (int i = 0; i < n; i++) {
            run++;
            if (i + 1 == n || c[i + 1] != c[i]) {
                if (run > top) {
                    top = run;
                    ways = 1;                                                  // viz: new-top
                } else if (run == top) {
                    ways++;                                                    // viz: tie
                }
                run = 0;
            }
        }
        out += to_string(n - top) + " " + to_string(ways) + "\n";             // viz: answer
    }
    cout << out;
    return 0;
}
