#include <bits/stdc++.h>
using namespace std;

// The count array needs one box per value from 0 to the largest value: top + 1 boxes.
vector<int> kthSmallestValues(const vector<int>& a, const vector<int>& ks) {
    int top = 0;
    for (int x : a)
        if (x > top) top = x;
    vector<int> cnt(top + 1, 0);
    for (int x : a) cnt[x]++;
    vector<int> answers;
    for (int k : ks) {
        int run = 0;  // how many values are <= v so far; starts again at 0 for every query
        for (int v = 0; v <= top; v++) {
            if (cnt[v] == 0) continue;  // an empty box does not change the total
            run += cnt[v];  // viz: add
            if (run >= k) {
                answers.push_back(v);  // viz: found
                break;
            }
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), ks(q);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < q; j++) cin >> ks[j];
    vector<int> answers = kthSmallestValues(a, ks);
    for (int x : answers) cout << x << '\n';
    return 0;
}
