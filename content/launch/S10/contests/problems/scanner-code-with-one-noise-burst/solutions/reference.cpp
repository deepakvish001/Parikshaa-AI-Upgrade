#include <bits/stdc++.h>
using namespace std;

static vector<int> zMatch(const string& p, const string& t) {
    string s = p + "#" + t;
    int len = s.size(), left = 0, right = 0;
    vector<int> z(len, 0);
    for (int i = 1; i < len; i++) {
        int k = 0;
        if (i < right) k = min(z[i - left], right - i);
        while (i + k < len && s[k] == s[i + k]) k++;
        if (i + k > right) left = i, right = i + k;
        z[i] = k;
    }
    return vector<int>(z.begin() + p.size() + 1, z.end());
}

long long countNoisy(const string& t, const string& p, int G) {
    int n = t.size(), m = p.size();
    vector<int> head = zMatch(p, t);
    vector<int> back = zMatch(string(p.rbegin(), p.rend()), string(t.rbegin(), t.rend()));
    vector<int> tail(n + 1, 0);
    for (int i = 0; i < n; i++) {
        head[i] = min(head[i], m - 1);
        tail[n - i] = min(back[i], m - 1);
    }
    vector<int> tree(m + 1, 0);
    auto change = [&](int length, int delta) {
        for (int i = length; i < m; i += i & -i) tree[i] += delta;
    };
    auto upto = [&](int i) {
        int got = 0;
        for (; i > 0; i &= i - 1) got += tree[i];
        return got;
    };
    long long total = 0;
    int inside = 0;
    for (int end = m + 1; end <= n; end++) {
        int fresh = head[end - m - 1];
        if (fresh) change(fresh, 1), inside++;
        long long old = (long long)end - m - G - 1;
        if (old >= 0 && head[old]) change(head[old], -1), inside--;
        if (tail[end])  // viz: end
            total += inside - upto(m - tail[end] - 1);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string t, p;
    int G;
    cin >> t >> p >> G;
    cout << countNoisy(t, p, G) << '\n';
    return 0;
}
