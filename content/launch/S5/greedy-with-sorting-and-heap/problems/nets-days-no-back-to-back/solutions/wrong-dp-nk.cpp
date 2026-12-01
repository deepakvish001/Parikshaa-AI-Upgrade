#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): a correct DP over (day, days picked so far, is today picked).
// It is O(n * k): with n = 10^5 and k = 5 * 10^4 that is 5 * 10^9 steps.
long long bestPoints(const vector<long long>& a, int k) {
    const long long NEG = LLONG_MIN / 4;
    vector<long long> off(k + 1, NEG), on(k + 1, NEG);  // today not picked / picked
    off[0] = 0;
    for (long long x : a) {
        for (int j = k; j >= 0; j--) {
            long long notToday = max(off[j], on[j]);
            long long today = (j > 0 && off[j - 1] > NEG) ? off[j - 1] + x : NEG;
            off[j] = notToday;
            on[j] = today;
        }
    }
    return max(off[k], on[k]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        out += to_string(bestPoints(a, k));
        out += '\n';
    }
    cout << out;
    return 0;
}
