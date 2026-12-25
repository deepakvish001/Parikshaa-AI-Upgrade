#include <bits/stdc++.h>
using namespace std;

struct Starts {
    int n;
    string s;
    vector<int> rnk;
    vector<vector<int>> table;

    explicit Starts(const string& text) : n(text.size()), s(text), rnk(text.size()) {
        long long base = max(n, 26) + 1;
        for (int i = 0; i < n; i++) rnk[i] = s[i] - 'a';
        vector<long long> keys(n);
        for (int k = 1, r = 0; r < n - 1; k *= 2) {
            for (int i = 0; i < n; i++) keys[i] = (rnk[i] * base + (i + k < n ? rnk[i + k] + 1 : 0)) * n + i;
            sort(keys.begin(), keys.end());
            r = -1;
            long long last = -1;
            for (long long key : keys) {
                if (key / n != last) last = key / n, r++;
                rnk[key % n] = r;
            }
        }
        vector<int> order(n), common(max(1, n - 1), 0);
        for (int i = 0; i < n; i++) order[rnk[i]] = i;
        for (int i = 0, h = 0; i < n; i++) {
            if (rnk[i] == n - 1) {
                h = 0;
                continue;
            }
            int j = order[rnk[i] + 1];
            while (i + h < n && j + h < n && s[i + h] == s[j + h]) h++;
            common[rnk[i]] = h;
            if (h) h--;
        }
        table.push_back(common);
        for (int step = 1; 2 * step <= (int)common.size(); step *= 2) {
            const vector<int>& low = table.back();
            vector<int> high(low.size() - step);
            for (size_t i = 0; i < high.size(); i++) high[i] = min(low[i], low[i + step]);
            table.push_back(high);
        }
    }

    int same(int i, int j) const {
        if (hash.empty()) {
            hash.assign(n + 1, 0);
            power.assign(n + 1, 1);
            for (int x = 0; x < n; x++) hash[x + 1] = hash[x] * 911 + s[x], power[x + 1] = power[x] * 911;
        }
        int lo = 0, hi = n - max(i, j);
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (hash[i + mid] - hash[i] * power[mid] == hash[j + mid] - hash[j] * power[mid]) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }
    mutable vector<unsigned long long> hash, power;
};

long long framePairs(const string& s) {
    int n = s.size();
    if (n == 1) return 0;
    Starts front(s), back(string(s.rbegin(), s.rend()));
    long long ways = 0, now = 0;
    vector<pair<long long, long long>> stack;
    for (int size : front.table[0]) {
        long long many = 1;
        while (!stack.empty() && stack.back().first >= size) {
            now -= stack.back().first * stack.back().second;
            many += stack.back().second;
            stack.pop_back();
        }
        stack.push_back({size, many});
        now += size * many;
        ways += now;
    }
    for (int d = 1; d <= (n - 1) / 2; d++) {
        int p = 0;  // viz: distance
        while (p + d < n) {
            if (s[p] != s[p + d]) {
                p += d;
                continue;
            }
            long long ahead = front.same(p, p + d), run = ahead;
            if (p > 0) run += back.same(n - p, n - p - d);
            if (run > d) ways -= (run - d) * (run - d + 1) / 2;
            p = ((p + ahead) / d + 1) * d;
        }
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << framePairs(s) << '\n';
    return 0;
}
