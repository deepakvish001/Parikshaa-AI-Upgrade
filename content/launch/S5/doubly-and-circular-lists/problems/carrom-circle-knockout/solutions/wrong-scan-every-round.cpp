#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): correct rules, but every round checks EVERY player still in the circle
// and rebuilds the array. When only one player leaves per round, there are about n rounds
// of about n work each: n * n / 2 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> s(n + 1);
        for (int i = 1; i <= n; i++) cin >> s[i];
        vector<int> gone(n + 1, 0), alive(n);
        iota(alive.begin(), alive.end(), 1);
        int rnd = 0;
        while (alive.size() >= 3) {
            rnd++;
            int k = alive.size();
            bool any = false;
            for (int i = 0; i < k; i++) {
                int p = alive[i], l = alive[(i + k - 1) % k], r = alive[(i + 1) % k];
                if (s[p] < s[l] && s[p] < s[r]) { gone[p] = rnd; any = true; }
            }
            if (!any) break;
            vector<int> keep;
            for (int p : alive) if (!gone[p]) keep.push_back(p);
            alive.swap(keep);
        }
        for (int i = 1; i <= n; i++) {
            if (i > 1) out += ' ';
            out += to_string(gone[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
