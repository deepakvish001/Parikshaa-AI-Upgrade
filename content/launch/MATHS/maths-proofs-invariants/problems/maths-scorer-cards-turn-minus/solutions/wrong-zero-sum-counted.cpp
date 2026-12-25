#include <bits/stdc++.h>
using namespace std;

// card holds n numbers. Return {picks, final row}.
pair<long long, vector<long long>> settleCards(int n, const vector<long long>& card) {
    vector<long long> head, values;
    long long s = 0;
    for (int i = 0; i + 1 < n; i++) {
        s += card[i];
        head.push_back(s);
        values.push_back(s);
        values.push_back(-s);
    }
    long long whole = s + card[n - 1];
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int m = values.size();
    vector<int> tree(m + 1, 0);
    auto rankOf = [&](long long v) {
        return int(lower_bound(values.begin(), values.end(), v) - values.begin()) + 1;
    };
    auto below = [&](int i) {
        int found = 0;
        for (; i > 0; i &= i - 1) found += tree[i];
        return found;
    };
    long long picks = 0;
    for (int seen = 0; seen < (int)head.size(); seen++) {
        long long p = head[seen];
        int bigger = seen - below(rankOf(p));
        int cancel = below(rankOf(-p));
if (p == 0) cancel = 0;
        picks += (long long)bigger + cancel + (p < 0);  // viz: count
        for (int i = rankOf(p); i <= m; i += i & -i) tree[i]++;
    }
    for (auto& p : head) p = llabs(p);
    sort(head.begin(), head.end());
    vector<long long> row;
    long long before = 0;
    for (long long size : head) {
        row.push_back(size - before);
        before = size;
    }
    row.push_back(whole - before);
    return {picks, row};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> card(n);
    for (auto& x : card) cin >> x;
    auto [picks, row] = settleCards(n, card);
    cout << picks << '\n';
    for (int i = 0; i < n; i++) cout << row[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
