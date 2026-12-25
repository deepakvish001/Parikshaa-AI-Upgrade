#include <bits/stdc++.h>
using namespace std;

// Sort the suffixes of a list of numbers 0 .. classes - 1 by doubling.
vector<int> suffixOrder(vector<int> code, int classes) {
    int n = code.size();
    vector<int> order(n), second(n), fresh(n), cnt(max(n, classes) + 1);
    auto byCode = [&]() {
        fill(cnt.begin(), cnt.end(), 0);
        for (int x : code) cnt[x + 1]++;
        for (size_t i = 1; i < cnt.size(); i++) cnt[i] += cnt[i - 1];
        for (int i : second) order[cnt[code[i]]++] = i;
    };
    iota(second.begin(), second.end(), 0);
    byCode();
    for (int step = 1;; step *= 2) {
        int p = 0;
        for (int i = max(0, n - step); i < n; i++) second[p++] = i;
        for (int i : order)
            if (i >= step) second[p++] = i - step;
        byCode();
        int r = 0;
        fresh[order[0]] = 0;
        for (int i = 1; i < n; i++) {
            int x = order[i], y = order[i - 1];
            int a = x + step < n ? code[x + step] : -1, b = y + step < n ? code[y + step] : -1;
            fresh[x] = r += code[x] != code[y] || a != b;
        }
        code = fresh;
        if (r == n - 1) return order;
    }
}

// Return the number of different patterns with at least two colours.
long long twoColour(const string& t, const vector<int>& c) {
    int m = t.size();
    vector<pair<char, int>> names;
    for (int i = 0; i < m; i++) names.push_back({t[i], c[i]});
    sort(names.begin(), names.end());
    names.erase(unique(names.begin(), names.end()), names.end());
    vector<int> code(m), before(m + 1, 0), rank(m), same(m, 0);
    for (int i = 0; i < m; i++) {
        code[i] = lower_bound(names.begin(), names.end(), make_pair(t[i], c[i])) - names.begin();
        before[i + 1] = before[i] + c[i];
    }
    int beads = before[m];
    vector<int> order = suffixOrder(code, names.size());
    for (int i = 0; i < m; i++) rank[order[i]] = i;
    for (int x = 0, k = 0; x < m; x++) {
        if (!rank[x]) {
            k = 0;
            continue;
        }
        int y = order[rank[x] - 1];
        while (x + k < m && y + k < m && code[x + k] == code[y + k]) k++;
        same[x] = before[x + k] - before[x];
        if (x + k < m && y + k < m && t[x + k] == t[y + k]) same[x] += min(c[x + k], c[y + k]);
        if (k) k--;
    }
    vector<int> last(26, -1), low(26, 0), done(26, 0), left(m, -1), right(m, -1), common(m, 0);
    vector<long long> now(26, 0);
    for (int x : order) {
        for (int& l : low) l = min(l, same[x]);
        if (!x) continue;
        int ch = t[x - 1] - 'a';
        left[x] = last[ch], common[x] = low[ch];
        if (last[ch] >= 0) right[last[ch]] = x;
        now[ch] += beads - before[x] - common[x];
        last[ch] = x, low[ch] = beads;
    }
    vector<int> bySize(m - 1);
    iota(bySize.begin(), bySize.end(), 0);
    sort(bySize.begin(), bySize.end(), [&](int a, int b) { return c[a] < c[b]; });
    long long answer = 0;
    for (int i : bySize) {
        int ch = t[i] - 'a', x = i + 1;
        answer = (int)(answer + now[ch] * (c[i] - done[ch]));
        done[ch] = c[i];
        int a = left[x], b = right[x];
        now[ch] += common[x] - (beads - before[x]);
        if (a >= 0) right[a] = b;
        if (b >= 0) {
            int joined = min(common[x], common[b]);
            now[ch] += common[b] - joined;
            left[b] = a, common[b] = joined;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    string t;
    cin >> m >> t;
    vector<int> c(m);
    for (int& x : c) cin >> x;
    cout << twoColour(t, c) << '\n';
    return 0;
}
