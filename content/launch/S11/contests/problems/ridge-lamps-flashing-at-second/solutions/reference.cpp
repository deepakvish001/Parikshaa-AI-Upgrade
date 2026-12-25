#include <bits/stdc++.h>
using namespace std;

const int B = 320, T = 100000;
int small_count[B + 1][B + 1], second_count[T + 1];
// events[j] = {type, a, b}. Return the answers of the questions.
vector<int> countFlashes(const vector<array<int, 3>>& events) {
    vector<pair<int, int>> lamps;
    vector<int> out;
    for (auto& [kind, a, b] : events) {
        if (kind == 3) {
            int total = second_count[a];
            for (int p = 1; p <= B; p++) total += small_count[p][a % p];
            out.push_back(total);  // viz: ask
            continue;
        }
        int p, r, step = 1;
        if (kind == 1) { p = a; r = b; lamps.push_back({p, r}); }
        else { p = lamps[a - 1].first; r = lamps[a - 1].second; step = -1; }
        if (p <= B) small_count[p][r] += step;  // viz: small
        else
            for (int s = r; s <= T; s += p) second_count[s] += step;  // viz: large
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (int x : countFlashes(events)) cout << x << '\n';
    return 0;
}
