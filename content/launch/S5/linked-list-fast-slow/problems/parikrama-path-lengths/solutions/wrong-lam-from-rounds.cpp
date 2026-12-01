#include <bits/stdc++.h>
using namespace std;

// Counts the rounds of the slow/fast phase and uses that count as the loop length.
// The rounds are a multiple of the loop length, not the loop length itself.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, s;
        cin >> n >> s;
        vector<int> nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        int slow = s, fast = s, rounds = 0;
        bool met = false;
        while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
            slow = nxt[slow];
            fast = nxt[nxt[fast]];
            rounds++;
            if (slow == fast) { met = true; break; }
        }
        if (!met) {
            int length = 0, cur = s;
            while (cur != 0) { length++; cur = nxt[cur]; }
            out += to_string(length) + " 0\n";
            continue;
        }
        int lam = rounds;
        slow = s;
        int mu = 0;
        while (slow != fast) { slow = nxt[slow]; fast = nxt[fast]; mu++; }
        out += to_string(mu) + " " + to_string(lam) + "\n";
    }
    cout << out;
    return 0;
}
