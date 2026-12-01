#include <bits/stdc++.h>
using namespace std;

// Mistake: std::sort is not stable. With a comparator that looks only at the marks, students with
// equal marks can come out in any order. On big inputs with many ties, std::sort does reorder them.
// (std::stable_sort with the same comparator would be correct.)
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    vector<int> marks(n);
    for (int q = 0; q < n; q++) cin >> names[q] >> marks[q];
    vector<int> order(n);
    for (int q = 0; q < n; q++) order[q] = q;
    sort(order.begin(), order.end(), [&](int x, int y) { return marks[x] > marks[y]; });
    string out;
    int moved = 0;
    for (int p = 0; p < n; p++) {
        out += names[order[p]];
        out += '\n';
        if (order[p] != p) moved++;
    }
    out += to_string(moved);
    out += '\n';
    cout << out;
    return 0;
}
