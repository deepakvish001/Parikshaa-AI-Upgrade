#include <bits/stdc++.h>
using namespace std;

struct Line { int kind, a, b; long long w; };
static int find_root(int x, vector<int>& parent, vector<long long>& extra) {
    vector<int> path;
    while (parent[x] != x) {
        path.push_back(x);
        x = parent[x];
    }
    long long total = 0;
    for (int i = (int)path.size() - 1; i >= 0; i--) {
        total += extra[path[i]];
        extra[path[i]] = total;
        parent[path[i]] = x;
    }
    return x;
}
// Return the output lines.
vector<string> weighBoxes(int n, const vector<Line>& lines) {
    vector<int> parent(n + 1);
    vector<long long> extra(n + 1, 0);
    for (int i = 0; i <= n; i++) parent[i] = i;
    vector<string> out;
    int thrown = 0;
    for (const Line& l : lines) {
        int ra = find_root(l.a, parent, extra), rb = find_root(l.b, parent, extra);  // viz: line
        if (l.kind == 2) {
            out.push_back(ra == rb ? to_string(extra[l.b] - extra[l.a]) : "?");
        } else if (ra == rb) {
            if (extra[l.b] - extra[l.a] != l.w) thrown++;
        } else {
            parent[rb] = ra;
            extra[rb] = extra[l.a] + l.w - extra[l.b];
        }
    }
    out.push_back(to_string(thrown));
    return out;
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<Line> lines(q);
    for (auto& l : lines) {
        cin >> l.kind >> l.a >> l.b;
        l.w = 0;
        if (l.kind == 1) cin >> l.w;
    }
    for (const string& s : weighBoxes(n, lines)) cout << s << '\n';
    return 0;
}
