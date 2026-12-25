#include <bits/stdc++.h>
using namespace std;

struct MaxTree {
    vector<int> t;
    MaxTree(int n) : t(n + 1, 0) {}
    int below(int i) const {
        int best = 0;
        for (i--; i > 0; i &= i - 1) best = std::max(best, t[i]);
        return best;
    }
    void put(int i, int length) {
        for (; i < (int)t.size(); i += i & -i) t[i] = std::max(t[i], length);
    }
};

// a[0..n-1] are the sales. Return the most days that can be picked.
int longestRise(int n, long long d, const vector<long long>& a) {
    vector<long long> values;
    for (long long v : a) { values.push_back(v); values.push_back(v + d); }
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    MaxTree before(values.size()), inside(values.size()), after(values.size());
    int answer = 0;
    for (int i = 0; i < n; i++) {
        int low = lower_bound(values.begin(), values.end(), a[i]) - values.begin() + 1;
        int high = lower_bound(values.begin(), values.end(), a[i] + d) - values.begin() + 1;
        int first = before.below(low) + 1;
        int second = std::max(before.below(high), inside.below(high)) + 1;
        int third = std::max(inside.below(low), after.below(low)) + 1;
        before.put(low, first);
        inside.put(high, second);
        after.put(low, third);
        answer = std::max({answer, first, second, third});  // viz: day
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    cout << longestRise(n, d, a) << '\n';
    return 0;
}
