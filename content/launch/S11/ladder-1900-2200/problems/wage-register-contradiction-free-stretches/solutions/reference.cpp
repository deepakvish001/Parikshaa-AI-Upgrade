#include <bits/stdc++.h>
using namespace std;

struct Line { int a, b; long long d; };

struct Groups {
    vector<int> parent, size, undo;
    vector<long long> offset;
    Groups(int n) : parent(n + 1), size(n + 1, 1), offset(n + 1, 0) {
        iota(parent.begin(), parent.end(), 0);
    }
    bool add(const Line& line) {
        int a = line.a, b = line.b;
        long long x = 0, y = 0;
        while (parent[a] != a) { x += offset[a]; a = parent[a]; }
        while (parent[b] != b) { y += offset[b]; b = parent[b]; }
        if (a == b) return x - y == line.d;
        long long gap = line.d - x + y;
        if (size[a] > size[b]) {
            swap(a, b);
            gap = -gap;
        }
        parent[a] = b;
        offset[a] = gap;
        size[b] += size[a];
        undo.push_back(a);
        return true;
    }
    void back(size_t mark) {
        while (undo.size() > mark) {
            int a = undo.back();
            undo.pop_back();
            size[parent[a]] -= size[a];
            parent[a] = a;
            offset[a] = 0;
        }
    }
};

void solve(int lo, int hi, int first, int last, const vector<Line>& lines, Groups& g, long long& total) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2;
    size_t mark = g.undo.size();
    for (int i = mid; i < std::min(hi + 1, first); i++) g.add(lines[i]);
    int end = std::max(first, mid);
    while (end < last && g.add(lines[end])) end++;
    total += end - mid;  // viz: found
    g.back(mark);
    for (int i = mid; i < std::min(hi + 1, first); i++) g.add(lines[i]);
    solve(lo, mid - 1, first, end, lines, g, total);
    g.back(mark);
    for (int i = std::max(first, hi + 1); i < end; i++) g.add(lines[i]);
    solve(mid + 1, hi, end, last, lines, g, total);
    g.back(mark);
}

// lines[i]: a had d more than b. Return the number of stretches that can be true.
long long countStretches(int n, const vector<Line>& lines) {
    Groups g(n);
    long long total = 0;
    solve(0, (int)lines.size() - 1, 0, (int)lines.size(), lines, g, total);
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Line> lines(m);
    for (auto& line : lines) cin >> line.a >> line.b >> line.d;
    cout << countStretches(n, lines) << '\n';
    return 0;
}
