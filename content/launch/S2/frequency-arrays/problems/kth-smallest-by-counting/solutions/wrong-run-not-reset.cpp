#include <bits/stdc++.h>
using namespace std;

// Wrong: the running total is made once, before the queries, and never set back to 0.
// The first query is right; later queries start with the old total and stop too early.
vector<int> kthSmallestValues(const vector<int>& a, const vector<int>& ks) {
    int top = 0;
    for (int x : a)
        if (x > top) top = x;
    vector<int> cnt(top + 1, 0);
    for (int x : a) cnt[x]++;
    vector<int> answers;
    long long run = 0;
    for (int k : ks) {
        int ans = top;
        for (int v = 0; v <= top; v++) {
            run += cnt[v];
            if (run >= k) {
                ans = v;
                break;
            }
        }
        answers.push_back(ans);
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
