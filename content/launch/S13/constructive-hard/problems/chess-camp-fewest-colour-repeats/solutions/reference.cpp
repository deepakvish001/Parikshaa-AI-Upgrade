#include <bits/stdc++.h>
using namespace std;

// places (white, black) of game t in round r; place n - 1 is the middle
pair<int, int> gameAt(int n, int r, int t) {
    if (t == 0) return r % 2 == 0 ? make_pair(n - 1, r) : make_pair(r, n - 1);
    int x = (r + t) % (n - 1), y = (r - t + n - 1) % (n - 1);
    return t % 2 == 1 ? make_pair(x, y) : make_pair(y, x);
}

// first holds (white, black). Return n - 1 rounds, each a list of (white, black).
vector<vector<pair<int, int>>> planCamp(int n, const vector<pair<int, int>>& first) {
    vector<int> child(n, 0);
    for (int t = 0; t < n / 2; t++) {
        auto [w, b] = gameAt(n, 0, t);
        child[w] = first[t].first;
        child[b] = first[t].second;
    }
    vector<vector<pair<int, int>>> rounds(n - 1);
    for (int r = 0; r < n - 1; r++) {
        for (int t = 0; t < n / 2; t++) {
            auto [w, b] = gameAt(n, r, t);
            rounds[r].push_back({child[w], child[b]});  // viz: game
        }
    }
    return rounds;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> first(n / 2);
    for (auto& g : first) cin >> g.first >> g.second;
    string out = to_string(n - 2) + "\n";
    for (auto& games : planCamp(n, first)) {
        for (auto& g : games) out += to_string(g.first) + " " + to_string(g.second) + " ";
        out.back() = '\n';
    }
    cout << out;
    return 0;
}
