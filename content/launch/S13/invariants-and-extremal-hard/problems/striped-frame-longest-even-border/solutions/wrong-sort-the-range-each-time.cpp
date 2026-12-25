#include <bits/stdc++.h>
using namespace std;

// Return the best frame length for every query {l, r} (1-based), 0 when there is none.
vector<long long> evenFrames(const vector<int>& a, const vector<pair<int, int>>& queries) {
    int n = a.size();
    const int INF = 2000000001;
    vector<long long> total(n + 1, 0);
    vector<int> odds(n + 1, 0);
    vector<vector<int>> big(1, vector<int>(n)), small(1, vector<int>(n));
    for (int i = 0; i < n; i++) {
        total[i + 1] = total[i] + a[i];
        odds[i + 1] = odds[i] + (a[i] & 1);
        big[0][i] = i;
        small[0][i] = a[i] & 1 ? a[i] : INF;
    }
    for (int half = 1; 2 * half <= n; half *= 2) {
        const auto &b = big.back(), &s = small.back();
        vector<int> b2(n), s2(n);
        for (int i = 0; i + 2 * half <= n; i++) {
            b2[i] = a[b[i]] >= a[b[i + half]] ? b[i] : b[i + half];
            s2[i] = min(s[i], s[i + half]);
        }
        big.push_back(b2);
        small.push_back(s2);
    }
    auto longest = [&](int l, int r) {  // the place of the longest stick of [l, r)
        int k = 31 - __builtin_clz(r - l);
        int p = big[k][l], q = big[k][r - (1 << k)];
        return a[p] >= a[q] ? p : q;
    };
    vector<long long> answer;
    for (auto [first, r] : queries) {
        vector<int> copy(a.begin() + first - 1, a.begin() + r);
        sort(copy.begin(), copy.end());
        if (copy.back() == 0) continue;
        int l = first - 1, k = 31 - __builtin_clz(r - l);
        int odd = min(small[k][l], small[k][r - (1 << k)]);
        long long length = total[r] - total[l], best = 0;
        int oddLeft = odds[r] - odds[l];
        vector<array<int, 3>> parts = {{longest(l, r), l, r}};
        while (!parts.empty()) {
            int at = 0;
            for (int i = 1; i < (int)parts.size(); i++) {
                if (a[parts[i][0]] > a[parts[at][0]]) at = i;
            }
            auto [p, from, to] = parts[at];
            long long top = a[p];  // viz: look
            long long cut = length & 1 ? odd : 0;
            if (top < length - top - cut && !(cut == top && oddLeft == 1)) {
                best = length - cut;
                break;
            }
            length -= top;
            oddLeft -= top & 1;
            parts[at] = parts.back();
            parts.pop_back();
            if (from < p) parts.push_back({longest(from, p), from, p});
            if (p + 1 < to) parts.push_back({longest(p + 1, to), p + 1, to});
        }
        answer.push_back(best);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (long long x : evenFrames(a, queries)) cout << x << '\n';
    return 0;
}
