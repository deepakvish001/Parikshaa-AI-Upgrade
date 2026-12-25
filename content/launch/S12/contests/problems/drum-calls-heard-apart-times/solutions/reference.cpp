#include <bits/stdc++.h>
using namespace std;

struct State {
    map<char, int> next;
    int link = -1, len = 0;
};

static bool fits(const set<int>& ends, int length, int k) {
    int at = *ends.begin();
    for (int have = 1; have < k; have++) {
        auto it = ends.lower_bound(at + length);
        if (it == ends.end()) return false;
        at = *it;
    }
    return true;
}

long long countCalls(const string& s, int k) {
    int n = s.size();
    vector<State> st(1);
    vector<set<int>> sets(1);
    int last = 0;
    for (int i = 0; i < n; i++) {
        char ch = s[i];
        int cur = st.size();
        st.push_back({{}, 0, st[last].len + 1});
        sets.push_back({i + 1});
        int p = last;
        while (p >= 0 && !st[p].next.count(ch)) {
            st[p].next[ch] = cur;
            p = st[p].link;
        }
        if (p >= 0) {
            int q = st[p].next[ch];
            if (st[q].len == st[p].len + 1) st[cur].link = q;
            else {
                int clone = st.size();
                State copy = st[q];
                copy.len = st[p].len + 1;
                st.push_back(copy);
                sets.push_back({});
                while (p >= 0 && st[p].next.count(ch) && st[p].next[ch] == q) {
                    st[p].next[ch] = clone;
                    p = st[p].link;
                }
                st[q].link = st[cur].link = clone;
            }
        }
        last = cur;
    }
    vector<vector<int>> buckets(n + 1);
    for (int v = 1; v < (int)st.size(); v++) buckets[st[v].len].push_back(v);
    long long total = 0;
    for (int length = n; length > 0; length--)
        for (int v : buckets[length]) {
            set<int>& ends = sets[v];  // viz: group
            int shortest = st[st[v].link].len + 1, longest = min(st[v].len, n / k);
            if ((int)ends.size() >= k && shortest <= longest && fits(ends, shortest, k)) {
                int low = shortest, high = longest;
                while (low < high) {
                    int mid = (low + high + 1) / 2;
                    if (fits(ends, mid, k)) low = mid;
                    else high = mid - 1;
                }
                total += low - shortest + 1;
            }
            int up = st[v].link;
            if (up > 0) {
                if (sets[up].size() < ends.size()) sets[up].swap(ends);
                sets[up].insert(ends.begin(), ends.end());
                ends.clear();
            }
        }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    string s;
    cin >> k >> s;
    cout << countCalls(s, k) << '\n';
    return 0;
}
