#include <bits/stdc++.h>
using namespace std;

static vector<int> join(vector<int> a, vector<int> b) {
    if (a.size() < b.size()) swap(a, b);
    for (int x : b) a.insert(lower_bound(a.begin(), a.end(), x), x);
    return a;
}

// Return the number of different substrings that have three copies with no shared letter.
long long countPhrases(const string& s) {
    int n = s.size();
    vector<int> sa(n), rk(n), fresh(n), lcp(n + 1, 0);
    vector<long long> key(n);
    for (int i = 0; i < n; i++) {
        sa[i] = i;
        rk[i] = s[i];
    }
    for (int step = 1;; step *= 2) {
        for (int i = 0; i < n; i++) key[i] = rk[i] * 1000000LL + (i + step < n ? rk[i + step] + 1 : 0);
        sort(sa.begin(), sa.end(), [&](int a, int b) { return key[a] < key[b]; });
        fresh[sa[0]] = 0;
        for (int i = 1; i < n; i++) fresh[sa[i]] = fresh[sa[i - 1]] + (key[sa[i - 1]] != key[sa[i]]);
        rk = fresh;
        if (rk[sa[n - 1]] == n - 1) break;
    }
    for (int i = 0, h = 0; i < n; i++) {
        if (rk[i] == 0) {
            h = 0;
            continue;
        }
        int j = sa[rk[i] - 1];
        while (i + h < n && j + h < n && s[i + h] == s[j + h]) h++;
        lcp[rk[i]] = h;
        if (h) h--;
    }
    long long total = 0;
    vector<pair<int, vector<int>>> st{{0, {}}};
    for (int i = 1; i <= n; i++) {
        int h = lcp[i];
        vector<int> cur{sa[i - 1]};
        while (st.back().first > h) {
            int depth = st.back().first;
            vector<int> pos = join(move(st.back().second), move(cur));
            st.pop_back();
            int above = max(h, st.back().first);
            int low = above, high = pos.size() >= 3 ? depth : above;
            while (low < high) {
                int mid = (low + high + 1) / 2;
                auto second = lower_bound(pos.begin(), pos.end(), pos[0] + mid);
                if (second != pos.end() && *second + mid <= pos.back()) low = mid;
                else high = mid - 1;
            }
            total += low - above;  // viz: group
            cur = move(pos);
        }
        if (st.back().first == h) st.back().second = join(move(st.back().second), move(cur));
        else st.push_back({h, move(cur)});
    }
    return total;
}

int main() {
    string s;
    cin >> s;
    cout << countPhrases(s) << '\n';
    return 0;
}
