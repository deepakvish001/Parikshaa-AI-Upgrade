#include <bits/stdc++.h>
using namespace std;

// diary holds {kind, a, b, t}; t is 0 for a question. Return {line, 0/1} or {-1, -1} per question.
vector<pair<int, int>> sinceWhen(int n, const vector<array<int, 4>>& diary) {
    vector<int> parent(n + 1), size_(n + 1, 1), flip(n + 1, 0), born(n + 1, INT_MAX);
    iota(parent.begin(), parent.end(), 0);
    vector<pair<int, int>> out;
    for (int line = 1; line <= (int)diary.size(); line++) {
        int kind = diary[line - 1][0], a = diary[line - 1][1], b = diary[line - 1][2], t = diary[line - 1][3];
        if (kind == 1) {
            int pa = 0, pb = 0;
            while (parent[a] != a) { pa ^= flip[a]; a = parent[a]; }
            while (parent[b] != b) { pb ^= flip[b]; b = parent[b]; }
            if (a != b) {
                if (size_[a] < size_[b]) swap(a, b);
                parent[b] = a;
                flip[b] = pa ^ pb ^ t;
                born[b] = line;  // viz: join
                size_[a] += size_[b];
            }
            continue;
        }
        int last = 0, side = 0, ra = a, rb = b;
        while (parent[ra] != ra) ra = parent[ra];
        while (parent[rb] != rb) rb = parent[rb];
        while (ra == rb && (parent[a] != a || parent[b] != b)) {
            if (born[a] > born[b]) swap(a, b);
            if (parent[a] == a) { last = side = -1; break; }
            last = born[a];
            side ^= flip[a];
            a = parent[a];
        }
        out.push_back({last, side});  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 4>> diary(q);
    for (auto& d : diary) {
        cin >> d[0] >> d[1] >> d[2];
        d[3] = 0;
        if (d[0] == 1) cin >> d[3];
    }
    for (auto [line, side] : sinceWhen(n, diary)) {
        if (line < 0) cout << "unknown\n";
        else cout << line << (side ? " different\n" : " same\n");
    }
    return 0;
}
