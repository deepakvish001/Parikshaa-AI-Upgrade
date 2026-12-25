#include <bits/stdc++.h>
using namespace std;

// f[i] is the number nurse i calls; f[0] is unused.
int mostInformed(int n, const vector<int>& f) {
    vector<int> extra(n + 1, -1), path;  // -1 unknown, -2 on the path
    int at = 1, known = 0;
    while (extra[at] == -1) {
        extra[at] = 0;
        known++;  // viz: known
        at = f[at];
    }
    int best = 0;
    for (int start = 2; start <= n; start++) {
        path.clear();
        at = start;
        while (extra[at] == -1) {
            extra[at] = -2;
            path.push_back(at);
            at = f[at];
        }
        if (extra[at] == -2) {
            int cut = find(path.begin(), path.end(), at) - path.begin();
            int ring = path.size() - cut;
            for (size_t i = cut; i < path.size(); i++) extra[path[i]] = ring;
            path.resize(cut);
        }
        int more = extra[at];
        for (int i = (int)path.size() - 1; i >= 0; i--) {
            extra[path[i]] = ++more;  // viz: chain
        }
        best = max(best, extra[start]);
    }
    return known + best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> f(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> f[i];
    cout << mostInformed(n, f) << '\n';
    return 0;
}
