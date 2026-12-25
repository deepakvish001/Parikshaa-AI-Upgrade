#include <bits/stdc++.h>
using namespace std;

// w[i] cards have quality v[i]. For each cost return the best expected gain as {num, den} in lowest terms.
vector<pair<long long, long long>> bestGains(const vector<long long>& v, const vector<long long>& w, const vector<long long>& costs) {
    int m = v.size();
    vector<pair<long long, long long>> rows(m), answers;
    for (int i = 0; i < m; i++) rows[i] = {v[i], w[i]};
    sort(rows.rbegin(), rows.rend());
    vector<long long> cnt(m + 1, 0), total(m + 1, 0), needed(m);
    for (int i = 0; i < m; i++) {
        needed[i] = total[i] - rows[i].first * cnt[i];
        cnt[i + 1] = cnt[i] + rows[i].second;
        total[i + 1] = total[i] + rows[i].first * rows[i].second;
    }
    for (long long c : costs) {
        long long budget = c * cnt[m];
        int low = 0, high = m;
        while (high - low > 1) {
            int mid = (low + high) / 2;
            if (needed[mid] <= budget) low = mid;
            else high = mid;
        }
        long long num = total[high] - budget, den = cnt[high];
        long long x = llabs(num), y = den;
        while (y) {
            long long r = x % y;
            x = y;
            y = r;
        }
        answers.push_back({num / x, den / x});  // viz: cost
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<long long> v(m), w(m), costs(q);
    for (int i = 0; i < m; i++) cin >> v[i] >> w[i];
    for (auto& c : costs) cin >> c;
    for (auto& [num, den] : bestGains(v, w, costs)) cout << num << ' ' << den << '\n';
    return 0;
}
