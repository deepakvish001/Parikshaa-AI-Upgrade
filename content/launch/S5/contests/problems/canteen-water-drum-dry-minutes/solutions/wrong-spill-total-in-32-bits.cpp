#include <bits/stdc++.h>
using namespace std;

// t[i] and v[i] describe visit i. Return {dry minutes, spilled litres}.
pair<long long, long long> drumDay(int C, long long T, int n, const vector<long long>& t, const vector<int>& v) {
    vector<pair<long long, int>> visits(n);
    for (int i = 0; i < n; i++) visits[i] = {t[i], v[i]};
    sort(visits.begin(), visits.end());
    long long water = C, now = 0, dry = 0;
    int spilled = 0;
    for (auto [when, litres] : visits) {
        long long gap = when - now;
        dry += max(0LL, gap - water);  // viz: gap
        water = max(0LL, water - gap);
        water += litres;
        spilled = (int)((unsigned)spilled + (unsigned)max(0LL, water - C));
        water = min(water, (long long)C);  // viz: pour
        now = when;
    }
    dry += max(0LL, T - now - water);
    return {dry, (long long)spilled};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int C, n;
    long long T;
    cin >> C >> T >> n;
    vector<long long> t(n);
    vector<int> v(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> v[i];
    auto [dry, spilled] = drumDay(C, T, n, t, v);
    cout << dry << ' ' << spilled << '\n';
    return 0;
}
