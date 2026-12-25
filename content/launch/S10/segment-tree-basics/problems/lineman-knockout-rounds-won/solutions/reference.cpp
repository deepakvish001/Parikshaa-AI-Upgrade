#include <bits/stdc++.h>
using namespace std;

// events: {type, p, x}. Return the answers of type 2.
vector<int> roundsWon(const vector<int>& score, const vector<array<int, 3>>& events) {
    int n = score.size();
    vector<int> top(2 * n, 0);
    for (int i = 0; i < n; i++) top[n + i] = score[i];
    for (int v = n - 1; v > 0; v--) top[v] = max(top[2 * v], top[2 * v + 1]);
    vector<int> answers;
    for (const auto& e : events) {
        int v = n + e[1] - 1;
        if (e[0] == 1) {
            top[v] = e[2];
            for (v /= 2; v > 0; v /= 2) top[v] = max(top[2 * v], top[2 * v + 1]);
            continue;
        }
        int mine = top[v], wins = 0;
        while (v > 1) {
            int other = top[v ^ 1];
            if (other > mine || (other == mine && v % 2 == 1)) break;
            wins++;  // viz: win
            v /= 2;
        }
        answers.push_back(wins);  // viz: tell
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> score(n);
    for (int& s : score) cin >> s;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (int a : roundsWon(score, events)) cout << a << '\n';
    return 0;
}
