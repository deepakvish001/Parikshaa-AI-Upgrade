#include <bits/stdc++.h>
using namespace std;

// Rounds of a knockout bracket, simulated as the statement says. alive holds the
// players still in, in bracket order; s[p] is player p's current strength.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    int n = 1 << k;
    vector<long long> s(n + 1);
    for (int i = 1; i <= n; i++) cin >> s[i];
    auto beats = [&](int a, int b) {
        return s[a] > s[b] || (s[a] == s[b] && a > b);
    };
    vector<int> alive(n);
    for (int i = 0; i < n; i++) alive[i] = i + 1;
    string rounds;
    while (alive.size() > 1) {
        vector<int> nxt;
        for (size_t i = 0; i < alive.size(); i += 2) {
            int a = alive[i], b = alive[i + 1];
            int w = beats(a, b) ? a : b;
            int l = (w == a) ? b : a;
            s[w] -= s[l] / 2;
            nxt.push_back(w);                                                  // viz: match
        }
        alive = nxt;
        for (size_t i = 0; i < alive.size(); i++) {
            if (i) rounds += ' ';
            rounds += to_string(alive[i]);
        }
        rounds += '\n';                                                        // viz: round
    }
    string out = to_string(alive[0]) + " " + to_string(s[alive[0]]) + "\n";    // viz: answer
    cout << out << rounds;
    return 0;
}
