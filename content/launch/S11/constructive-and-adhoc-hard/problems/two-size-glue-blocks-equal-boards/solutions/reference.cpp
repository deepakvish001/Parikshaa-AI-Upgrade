#include <bits/stdc++.h>
using namespace std;

struct Line {
    int i, j;
    long long k;
};

// Return the number of jobs and fill plan (boards from 1), or -1 if the boards can never be equal.
long long equalBoards(const vector<long long>& a, vector<Line>& plan) {
    int n = a.size();
    long long total = accumulate(a.begin(), a.end(), 0LL);
    if (n == 1) return 0;
    if (n % 3 == 0 && total % 3) return -1;
    long long longest = *max_element(a.begin(), a.end()), shortest = *min_element(a.begin(), a.end());
    long long low = longest, high = longest + 4000000000LL;
    while (low < high) {
        long long T = (low + high) / 2, D = n * T - total, over = 0;
        for (long long v : a) over += max(0LL, 3 * (T - v) - D);
        if (2 * D >= 3 * (T - shortest) && over <= D) high = T;
        else low = T + 1;
    }
    long long T = low, m = 0;
    vector<long long> d(n);
    while (true) {
        long long D = n * T - total, odd = 0, over = 0;
        m = D / 3;
        for (int i = 0; i < n; i++) {
            d[i] = T - a[i];
            odd += d[i] % 2;
            over += max(0LL, d[i] - m);
        }
        if (D % 3 == 0 && (T - shortest + 1) / 2 <= m && odd <= m && over <= m) break;
        T++;
    }
    vector<long long> big(n), small(n);
    long long rest = m;
    for (int i = 0; i < n; i++) {
        big[i] = max(0LL, d[i] - m);
        rest -= big[i];
    }
    for (int i = 0; i < n; i++) {
        long long more = min(rest, d[i] / 2 - big[i]);
        big[i] += more;  // viz: share
        rest -= more;
        small[i] = d[i] - 2 * big[i];
    }
    vector<Line> pairs;
    int i = 0, j = n - 1;
    long long done = 0;
    while (done < m) {
        if (small[i] == 0) i++;
        else if (big[j] == 0) j--;
        else {
            long long k = min(small[i], big[j]);
            pairs.push_back({i, j, k});  // viz: match
            small[i] -= k;
            big[j] -= k;
            done += k;
        }
    }
    int bad = -1;
    long long need = 0;
    for (const Line& p : pairs)
        if (p.i == p.j) {
            bad = p.i;
            need = p.k;
        }
    for (Line p : pairs) {
        if (p.i == p.j) continue;
        if (need && p.i != bad && p.j != bad) {
            long long k = min(p.k, need);
            plan.push_back({bad + 1, p.j + 1, k});
            plan.push_back({p.i + 1, bad + 1, k});
            p.k -= k;
            need -= k;
        }
        if (p.k) plan.push_back({p.i + 1, p.j + 1, p.k});
    }
    return m;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int cases;
    cin >> cases;
    while (cases--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto& v : a) cin >> v;
        vector<Line> plan;
        long long m = equalBoards(a, plan);
        if (m < 0) {
            cout << -1 << '\n';
            continue;
        }
        cout << m << ' ' << plan.size() << '\n';
        for (const Line& p : plan) cout << p.i << ' ' << p.j << ' ' << p.k << '\n';
    }
    return 0;
}
