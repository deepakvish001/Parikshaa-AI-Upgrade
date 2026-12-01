#include <bits/stdc++.h>
using namespace std;

// Players 1..n sit in a circle: a circular doubly linked list in two arrays.
// score[p] is player p's score (score[0] is unused). Returns the round in which each
// player left, 0 for players who never left.
vector<int> knockoutRounds(int n, const vector<int>& score) {
    vector<int> nxt(n + 1), prv(n + 1);
    for (int p = 1; p <= n; p++) {
        nxt[p] = p % n + 1;
        prv[p] = (p - 2 + n) % n + 1;
    }
    vector<int> gone(n + 1, 0), seen(n + 1, 0);
    int alive = n;
    vector<int> cand(n);
    iota(cand.begin(), cand.end(), 1);  // only these players can leave this round
    int rnd = 0;
    while (alive >= 3 && !cand.empty()) {
        rnd++;
        vector<int> losers;
        for (int p : cand) {
            if (gone[p] || seen[p] == rnd) continue;
            seen[p] = rnd;
            if (score[p] < score[prv[p]] && score[p] < score[nxt[p]]) losers.push_back(p);
        }
        // Two neighbours can never both lose, so unlinking one by one is safe:
        // every loser's prv and nxt are players who stay.
        cand.clear();
        for (int p : losers) {
            gone[p] = rnd;
            int left = prv[p], right = nxt[p];
            nxt[left] = right;
            prv[right] = left;  // viz: out
            alive--;
            cand.push_back(left);
            cand.push_back(right);
        }
    }
    return vector<int>(gone.begin() + 1, gone.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> score(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> score[i];
        vector<int> gone = knockoutRounds(n, score);
        for (int i = 0; i < n; i++) {
            if (i) out += ' ';
            out += to_string(gone[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
