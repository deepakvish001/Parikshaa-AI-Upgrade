#include <bits/stdc++.h>
using namespace std;

// Question j is trays l[j] .. r[j] (from 1) and the gap d[j]. Return one answer for each.
vector<int> trioCounts(const vector<int>& year, const vector<int>& l, const vector<int>& r, const vector<int>& d) {
    int n = year.size(), q = l.size();
    {
        vector<int> mark(200001, -1), done(100001, -1), res(q, 0);
        for (int i = 0; i < q; i++) {
            for (int p = l[i] - 1; p < r[i]; p++) mark[year[p]] = i;
            for (int p = l[i] - 1; p < r[i]; p++) {
                int a = year[p];
                if (done[a] == i) continue;
                done[a] = i;
                if (mark[a + d[i]] == i && mark[a + 2 * d[i]] == i) res[i]++;
            }
        }
        return res;
    }
    int width = n / ((int)sqrt((double)q) + 1) + 1;
    vector<long long> keys(q);
    for (int i = 0; i < q; i++) {
        int block = (l[i] - 1) / width;
        int end = r[i] - 1;
        if (block % 2) end = n - 1 - end;
        keys[i] = ((long long)block * n + end) * q + i;
    }
    sort(keys.begin(), keys.end());
    vector<int> have(100001, 0), out(q);
    static bitset<100001> seen;
    seen.reset();
    auto add = [&](int y) {
        if (have[y]++ == 0) seen.set(y);
    };
    auto drop = [&](int y) {
        if (--have[y] == 0) seen.reset(y);
    };
    int left = 0, right = -1;
    for (long long key : keys) {
        int i = key % q;
        int a = l[i] - 1, b = r[i] - 1;
        while (left > a) add(year[--left]);
        while (right < b) add(year[++right]);
        while (left < a) drop(year[left++]);
        while (right > b) drop(year[right--]);
        int found = (seen & (seen >> d[i]) & (seen >> (2 * d[i]))).count();
        out[i] = found;  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> year(n), l(q), r(q), d(q);
    for (int& y : year) cin >> y;
    for (int i = 0; i < q; i++) cin >> l[i] >> r[i] >> d[i];
    for (int v : trioCounts(year, l, r, d)) cout << v << '\n';
    return 0;
}
