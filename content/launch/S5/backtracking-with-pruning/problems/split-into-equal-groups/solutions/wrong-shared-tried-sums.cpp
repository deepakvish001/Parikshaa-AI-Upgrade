#include <bits/stdc++.h>
using namespace std;

// Extra prune: at step p, skip a group whose total was already tried at this step.
// BUG: the marks for step p live in a global table that is never cleared, so when the
// search comes back to step p in another branch, totals tried in the old branch are skipped.
bool triedSum[16][70001];

bool place(int p, const vector<int>& order, const vector<int>& w, int k, int target, vector<int>& sums, vector<int>& group) {
    if (p == (int)order.size()) return true;
    int box = order[p];
    int x = w[box];
    for (int j = 0; j < k; j++) {
        if (sums[j] + x > target) continue;
        if (triedSum[p][sums[j]]) continue;
        triedSum[p][sums[j]] = true;
        sums[j] += x;
        group[box] = j + 1;
        if (place(p + 1, order, w, k, target, sums, group)) return true;
        sums[j] -= x;
    }
    return false;
}

vector<int> splitGroups(const vector<int>& w, int k) {
    int n = w.size();
    int total = 0;
    for (int x : w) total += x;
    if (total % k != 0) return {};
    int target = total / k;
    if (*max_element(w.begin(), w.end()) > target) return {};
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return w[a] > w[b]; });
    vector<int> sums(k, 0), group(n, 0);
    if (place(0, order, w, k, target, sums, group)) return group;
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    vector<int> group = splitGroups(w, k);
    if (group.empty()) {
        cout << "NO\n";
    } else {
        cout << "YES\n";
        for (int i = 0; i < n; i++) cout << group[i] << (i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
