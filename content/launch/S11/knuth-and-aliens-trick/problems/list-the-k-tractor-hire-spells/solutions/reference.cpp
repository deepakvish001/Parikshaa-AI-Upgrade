#include <bits/stdc++.h>
using namespace std;

typedef vector<pair<int, int>> Spells;

Spells makePlan(int n, int lo, int hi, const vector<long long>& prefix, long long fee, int tie) {
    const long long big = 1 << 17;
    long long cost = fee * big + tie;
    vector<long long> best(n + 1, 0), base(n + 1, 0);
    vector<int> came(n + 1, -1), window(n + 1, 0);
    int head = 0, tail = 0;
    for (int i = 1; i <= n; i++) {
        int j = i - lo;
        if (j >= 0) {
            while (tail > head && base[window[tail - 1]] <= base[j]) tail--;
            window[tail++] = j;
        }
        long long score = best[i - 1];
        if (tail > head && window[head] < i - hi) head++;
        if (tail > head) {
            long long take = base[window[head]] + prefix[i] * big - cost;
            if (take > score) {
                score = take;
                came[i] = window[head];
            }
        }
        best[i] = score;
        base[i] = score - prefix[i] * big;
    }
    Spells spells;
    for (int i = n; i > 0;) {
        if (came[i] < 0) i--;
        else {
            spells.push_back({came[i], i});
            i = came[i];
        }
    }
    reverse(spells.begin(), spells.end());
    return spells;
}

Spells splicePlans(int n, int k, const Spells& few, const Spells& many) {
    int a = few.size(), b = many.size(), extra = k - a;
    if (extra == 0) return few;
    if (b == k) return many;
    for (int i = 0; i < a; i++) {
        int t = i + extra;
        if (t < b && few[i].first <= many[t].first && many[t].second <= few[i].second) {
            Spells out(many.begin(), many.begin() + t);
            out.push_back({many[t].first, few[i].second});
            out.insert(out.end(), few.begin() + i + 1, few.end());
            return out;
        }
    }
    vector<char> busy(n + 1, 0);
    vector<int> doneFew(n + 1, 0), doneMany(n + 1, 0);
    for (auto& s : few) {
        doneFew[s.second]++;
        for (int d = s.first + 1; d < s.second; d++) busy[d] = 1;
    }
    for (auto& s : many) {
        doneMany[s.second]++;
        for (int d = s.first + 1; d < s.second; d++) busy[d] = 1;
    }
    int x = 0, y = 0;
    for (int v = 0; v <= n; v++) {
        x += doneFew[v];
        y += doneMany[v];
        if (!busy[v] && y - x == extra) {
            Spells out(many.begin(), many.begin() + y);
            out.insert(out.end(), few.begin() + x, few.end());
            return out;
        }
    }
    return few;
}

// a is indexed from 0. Return {total, spells} with days from 1; {-1, {}} if k spells do not fit.
pair<long long, vector<pair<int, int>>> hireSpells(int n, int k, int lo, int hi, const vector<int>& a) {
    if ((long long)k * lo > n) return {-1, {}};
    vector<long long> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + a[i];
    long long low = -100000000, high = 100000000;
    while (low < high) {
        long long mid = low + (high - low) / 2;
        int runs = makePlan(n, lo, hi, prefix, mid, 1).size();  // viz: fee
        if (runs <= k) high = mid;
        else low = mid + 1;
    }
    Spells chosen = splicePlans(n, k, makePlan(n, lo, hi, prefix, low, 1), makePlan(n, lo, hi, prefix, low, -1));
    long long total = 0;
    for (auto& s : chosen) {
        total += prefix[s.second] - prefix[s.first];
        s.first++;
    }
    return {total, chosen};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, lo, hi;
    cin >> n >> k >> lo >> hi;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    auto result = hireSpells(n, k, lo, hi, a);
    cout << result.first << '\n';
    for (auto& s : result.second) cout << s.first << ' ' << s.second << '\n';
    return 0;
}
