#include <bits/stdc++.h>
using namespace std;

long long countSpells(const vector<int>& d, int K, long long L, long long R) {
    int n = d.size();
    vector<long long> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) prefix[i + 1] = (int)(prefix[i] + d[i]);
    vector<long long> values = prefix;
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int size = values.size();
    vector<int> tree(size + 1, 0);
    auto add = [&](long long value, int by) {
        for (int at = lower_bound(values.begin(), values.end(), value) - values.begin() + 1; at <= size; at += at & -at) tree[at] += by;
    };
    auto below = [&](int at) {
        int total = 0;
        for (; at > 0; at &= at - 1) total += tree[at];
        return total;
    };
    long long answer = 0;
    add(0, 1);
    for (int j = 1; j <= n; j++) {
        if (j > K) add(prefix[j - K - 1], -1);
        int high = upper_bound(values.begin(), values.end(), prefix[j] - L) - values.begin();
        int low = lower_bound(values.begin(), values.end(), prefix[j] - R) - values.begin();
        int found = below(high) - below(low);
        answer += found;  // viz: end
        add(prefix[j], 1);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K;
    long long L, R;
    cin >> n >> K >> L >> R;
    vector<int> d(n);
    for (int& x : d) cin >> x;
    cout << countSpells(d, K, L, R) << '\n';
    return 0;
}
