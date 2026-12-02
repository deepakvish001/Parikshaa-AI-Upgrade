#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: it follows every student's comic around the whole loop on its
// own. When all n = 10^5 students form 1 loop that is n walks of n steps, 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> p(n + 1);
        for (int i = 1; i <= n; i++) cin >> p[i];
        for (int i = 1; i <= n; i++) {
            int holder = p[i], days = 1;
            while (holder != i) {
                holder = p[holder];
                days++;
            }
            cout << days << (i == n ? '\n' : ' ');
        }
    }
    return 0;
}
