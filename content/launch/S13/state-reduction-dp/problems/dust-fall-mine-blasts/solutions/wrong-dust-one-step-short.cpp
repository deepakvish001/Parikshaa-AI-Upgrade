#include <bits/stdc++.h>
using namespace std;

// up, coal and dust are indexed 1..n (up[1] = 0). Return the largest total coal.
long long bestBlasts(int n, const vector<int>& up, const vector<int>& coal, const vector<int>& dust) {
    vector<int> len(n + 1, 1), deep(n + 1, 0), pos(n + 1, -1), first(n + 1, 0), after(n + 1, 0);
    for (int v = n; v >= 2; v--) {
        int p = up[v];
        after[v] = first[p];
        first[p] = v;
        if (len[v] + 1 > len[p]) {
            len[p] = len[v] + 1;
            deep[p] = v;
        }
    }
    // the list of v is best[pos[v] .. pos[v] + len[v] - 1]; its deepest child uses the same cells from pos[v] + 1
    int used = 0;
    for (int v = 1; v <= n; v++) {
        if (pos[v] < 0) {
            pos[v] = used;
            used += len[v];
        }
        if (deep[v]) pos[deep[v]] = pos[v] + 1;
    }
    vector<long long> best(used + 1, 0);
    for (int v = n; v >= 1; v--) {
        long long* here = &best[pos[v]];
        for (int c = first[v]; c; c = after[c]) {
            if (c == deep[v]) continue;
            for (int d = 0; d < len[c]; d++) here[1 + d] += best[pos[c] + d];
        }
        long long skip = len[v] > 1 ? here[1] : 0;
        long long far = dust[v] + 1 < len[v] ? here[max(1, dust[v])] : 0;
        here[0] = max(coal[v] + far, skip);  // viz: add
    }
    return best[pos[1]];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> up(n + 1, 0), coal(n + 1, 0), dust(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> up[i];
    for (int i = 1; i <= n; i++) cin >> coal[i];
    for (int i = 1; i <= n; i++) cin >> dust[i];
    cout << bestBlasts(n, up, coal, dust) << '\n';
    return 0;
}
