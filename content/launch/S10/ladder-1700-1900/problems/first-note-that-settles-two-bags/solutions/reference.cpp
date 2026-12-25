#include <bits/stdc++.h>
using namespace std;

struct Note {
    int u, v;
    char t;
};

vector<string> firstKnown(int n, const vector<Note>& notes, const vector<pair<int, int>>& asks) {
    vector<int> up(n + 1), when(n + 1, 1000000000), flip(n + 1, 0), group(n + 1, 1);
    for (int i = 0; i <= n; i++) up[i] = i;
    auto climb = [&](int v) {
        int side = 0;
        while (up[v] != v) {
            side ^= flip[v];
            v = up[v];
        }
        return make_pair(v, side);
    };
    for (int j = 1; j <= (int)notes.size(); j++) {
        auto [a, sideU] = climb(notes[j - 1].u);
        auto [b, sideV] = climb(notes[j - 1].v);
        if (a != b) {
            if (group[a] < group[b]) swap(a, b);
            up[b] = a, when[b] = j;  // viz: join
            flip[b] = sideU ^ sideV ^ (notes[j - 1].t == 'O');
            group[a] += group[b];
        }
    }
    vector<string> answers;
    for (auto [x, y] : asks) {
        int last = 0, side = 0;
        while (x != y) {
            if (when[x] > when[y]) swap(x, y);
            if (up[x] == x) break;
            last = std::max(last, when[x]);
            side ^= flip[x];
            x = up[x];
        }
        answers.push_back(x == y ? to_string(last) + (side ? " O" : " S") : "-1");  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<Note> notes(m);
    for (auto& e : notes) cin >> e.u >> e.v >> e.t;
    vector<pair<int, int>> asks(q);
    for (auto& a : asks) cin >> a.first >> a.second;
    for (auto& s : firstKnown(n, notes, asks)) cout << s << '\n';
    return 0;
}
