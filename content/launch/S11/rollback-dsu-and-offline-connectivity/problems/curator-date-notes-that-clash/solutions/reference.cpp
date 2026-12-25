#include <bits/stdc++.h>
using namespace std;

struct Line {
    char kind;
    int u, v, d;  // for "-", u is the note number j
};

// Return the answers to the "?" lines.
vector<string> dateNotes(int n, const vector<Line>& lines) {
    int q = lines.size();
    vector<Line> notes;
    vector<int> start, stop;
    for (int i = 0; i < q; i++) {
        if (lines[i].kind == '+') {
            notes.push_back(lines[i]);
            start.push_back(i);
            stop.push_back(q);
        } else if (lines[i].kind == '-') {
            stop[lines[i].u - 1] = i;
        }
    }
    vector<vector<int>> tree(4 * q);
    function<void(int, int, int, int, int, int)> place = [&](int node, int low, int high, int first, int last, int note) {
        if (first <= low && high <= last) {
            tree[node].push_back(note);
            return;
        }
        int mid = (low + high) / 2;
        if (first <= mid) place(2 * node, low, mid, first, last, note);
        if (last > mid) place(2 * node + 1, mid + 1, high, first, last, note);
    };
    for (int j = 0; j < (int)notes.size(); j++) place(1, 0, q - 1, start[j], stop[j] - 1, j);

    vector<int> parent(n + 1), sz(n + 1, 1), bad(n + 1, 0);
    vector<long long> step(n + 1, 0);
    for (int i = 0; i <= n; i++) parent[i] = i;
    vector<pair<int, int>> history;
    vector<string> out;
    auto findRoot = [&](int x) {
        long long year = 0;
        while (parent[x] != x) {
            year += step[x];
            x = parent[x];
        }
        return make_pair(x, year);
    };
    auto add = [&](const Line& note) {
        auto [a, yearU] = findRoot(note.u);
        auto [b, yearV] = findRoot(note.v);
        if (a == b) {
            if (yearV - yearU != note.d) {
                bad[a]++;
                history.push_back({0, a});
            }
            return;
        }
        long long shift = yearU + note.d - yearV;
        if (sz[a] < sz[b]) {
            swap(a, b);
            shift = -shift;
        }
        parent[b] = a;
        step[b] = shift;  // viz: join
        sz[a] += sz[b];
        bad[a] += bad[b];
        history.push_back({b, a});
    };
    function<void(int, int, int)> walk = [&](int node, int low, int high) {
        size_t mark = history.size();
        for (int j : tree[node]) add(notes[j]);
        if (low < high) {
            int mid = (low + high) / 2;
            walk(2 * node, low, mid);
            walk(2 * node + 1, mid + 1, high);
        } else if (lines[low].kind == '?') {
            auto [a, yearU] = findRoot(lines[low].u);
            auto [b, yearV] = findRoot(lines[low].v);
            string text = a != b ? "unknown" : bad[a] ? "clash" : to_string(yearV - yearU);
            out.push_back(text);  // viz: ask
        }
        while (history.size() > mark) {
            auto [child, root] = history.back();
            history.pop_back();
            if (child == 0) bad[root]--;
            else {
                parent[child] = child;
                step[child] = 0;
                sz[root] -= sz[child];
                bad[root] -= bad[child];
            }
        }
    };
    walk(1, 0, q - 1);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<Line> lines(q);
    for (Line& line : lines) {
        cin >> line.kind;
        line.v = line.d = 0;
        cin >> line.u;
        if (line.kind != '-') cin >> line.v;
        if (line.kind == '+') cin >> line.d;
    }
    for (const string& text : dateNotes(n, lines)) cout << text << '\n';
    return 0;
}
