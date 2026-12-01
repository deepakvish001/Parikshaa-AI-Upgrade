#include <bits/stdc++.h>
using namespace std;

// Bug: on equal strength the first player of the pair (the smaller number) is kept,
// because the check is >= . The statement says the larger number wins a tie.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    int n = 1 << k;
    vector<long long> s(n + 1);
    for (int i = 1; i <= n; i++) cin >> s[i];
    vector<int> alive(n);
    for (int i = 0; i < n; i++) alive[i] = i + 1;
    string rounds;
    while (alive.size() > 1) {
        vector<int> nxt;
        for (size_t i = 0; i < alive.size(); i += 2) {
            int a = alive[i], b = alive[i + 1];
            int w = s[a] >= s[b] ? a : b;
            int l = (w == a) ? b : a;
            s[w] -= s[l] / 2;
            nxt.push_back(w);
        }
        alive = nxt;
        for (size_t i = 0; i < alive.size(); i++) {
            if (i) rounds += ' ';
            rounds += to_string(alive[i]);
        }
        rounds += '\n';
    }
    cout << alive[0] << ' ' << s[alive[0]] << '\n' << rounds;
    return 0;
}
