#include <bits/stdc++.h>
using namespace std;

static int findRoot(vector<int>& parent, vector<long long>& above, int x) {
    vector<int> path;
    while (parent[x] != x) {
        path.push_back(x);
        x = parent[x];
    }
    long long total = 0;
    for (int i = (int)path.size() - 1; i >= 0; i--) {
        total += above[path[i]];
        above[path[i]] = total;
        parent[path[i]] = x;
    }
    return x;
}
// lines[i] is {1, a, b, d} or {2, a, b, 0}. Returns the output lines.
vector<string> heightReports(int n, const vector<array<int, 4>>& lines) {
    vector<int> parent(n + 1);
    vector<long long> above(n + 1, 0);
    for (int i = 0; i <= n; i++) parent[i] = i;
    vector<string> out;
    int thrown = 0;
    for (auto& line : lines) {
        int kind = line[0], a = line[1], b = line[2];
        int ra = findRoot(parent, above, a);
        int rb = findRoot(parent, above, b);  // viz: line
        if (kind == 2) {
            out.push_back(ra == rb ? to_string(above[b] - above[a]) : string("unknown"));
        } else if (ra != rb) {
            parent[rb] = ra;
            above[rb] = above[a] + line[3] - above[b];
        } else if (above[b] - above[a] != line[3]) {
            thrown++;
        }
    }
    out.push_back(to_string(thrown));
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 4>> lines(q);
    for (auto& line : lines) {
        cin >> line[0] >> line[1] >> line[2];
        line[3] = 0;
        if (line[0] == 1) cin >> line[3];
    }
    for (auto& s : heightReports(n, lines)) cout << s << '\n';
    return 0;
}
