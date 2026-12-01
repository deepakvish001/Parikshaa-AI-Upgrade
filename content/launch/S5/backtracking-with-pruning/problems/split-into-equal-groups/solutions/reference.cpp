#include <bits/stdc++.h>
using namespace std;

// Puts the boxes order[p..] into the k groups; true when every box has a group.
bool place(int p, const vector<int>& order, const vector<int>& w, int k, int target, vector<int>& sums, vector<int>& group) {
    // Base case: every box has a group, and no group passed the target, so every group is exactly the target.
    if (p == (int)order.size()) return true;  // viz: done
    int box = order[p];
    int x = w[box];
    bool emptyTried = false;
    for (int j = 0; j < k; j++) {
        // Rule check before we choose: the group must have room for this box.
        if (sums[j] + x > target) continue;
        // Symmetry: all empty groups look the same, so we try only the first empty one.
        if (sums[j] == 0) {
            if (emptyTried) continue;
            emptyTried = true;
        }
        sums[j] += x;  // choose
        group[box] = j + 1;  // viz: choose
        if (place(p + 1, order, w, k, target, sums, group)) return true;  // explore
        sums[j] -= x;  // viz: undo
    }
    return false;
}

// Returns the group of every box (1..k), or an empty vector when no split exists.
vector<int> splitGroups(const vector<int>& w, int k) {
    int n = w.size();
    int total = 0;
    for (int x : w) total += x;
    // Prune 1: k equal groups need a total that k divides.
    if (total % k != 0) return {};
    int target = total / k;
    // Prune 2: a box heavier than one group can never fit.
    if (*max_element(w.begin(), w.end()) > target) return {};
    // Heaviest first (equal weights keep their input order): big boxes fail early.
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
