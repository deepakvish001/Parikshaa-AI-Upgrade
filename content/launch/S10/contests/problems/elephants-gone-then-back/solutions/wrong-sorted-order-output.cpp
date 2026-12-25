#include <bits/stdc++.h>
using namespace std;

// a[0..n-1] are the visits of days 1..n; question k is (l[k], r[k]). Return q answers.
vector<int> goneAndBack(int n, const vector<int>& a, int q, const vector<int>& l, const vector<int>& r) {
    vector<int> nxt(n + 1, 0), last(35001, 0), tree(n + 1, 0), answer(q), order(q);
    for (int day = 1; day <= n; day++) {
        int e = a[day - 1];
        if (last[e]) nxt[last[e]] = day;
        last[e] = day;
    }
    for (int i = 0; i < q; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int i, int j) { return l[i] < l[j]; });
    int day = 1, added = 0;
    int at = 0;
    for (int k : order) {
        for (; day < l[k]; day++) {
            if (nxt[day]) {
                added++;  // viz: add
                for (int x = nxt[day]; x <= n; x += x & -x) tree[x]++;
            }
        }
        int below = 0;
        for (int x = r[k]; x > 0; x -= x & -x) below += tree[x];
        answer[at++] = added - below;  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), l(q), r(q);
    for (int& v : a) cin >> v;
    for (int i = 0; i < q; i++) cin >> l[i] >> r[i];
    for (int v : goneAndBack(n, a, q, l, r)) cout << v << '\n';
    return 0;
}
