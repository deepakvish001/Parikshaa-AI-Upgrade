#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long ull;
const ull MOD = 998244353;

struct Visit {
    long long day;
    ull value;
};
const ull LIMIT = 8 * MOD * MOD;

void addTo(ull& sum, ull product) {
    sum += product;
    if (sum >= LIMIT) sum -= LIMIT;
}

// The last k codes, `days` days later.
vector<ull> advance(const vector<ull>& rule, const vector<ull>& window, long long days) {
    int k = rule.size();
    vector<ull> poly(k, 0), wide(2 * k);
    poly[0] = 1;
    int bit = 0;
    while ((days >> bit) > 1) bit++;
    for (; bit >= 0; bit--) {
        int shift = days >> bit & 1;
        fill(wide.begin(), wide.end(), 0);
        for (int i = 0; i < k; i++)
            if (poly[i])
                for (int j = 0; j < k; j++) addTo(wide[i + j + shift], poly[i] * poly[j]);
        for (int i = 2 * k - 1; i >= k; i--) {
            ull top = wide[i] % MOD;
            if (top)
                for (int j = 1; j <= k; j++) addTo(wide[i - j], top * rule[j - 1]);
        }
        for (int i = 0; i < k; i++) poly[i] = wide[i] % MOD;  // viz: bit
    }
    vector<ull> codes = window, later(k);
    for (int n = k; n < 2 * k - 1; n++) {
        ull sum = 0;
        for (int j = 1; j <= k; j++) addTo(sum, rule[j - 1] * codes[n - j]);
        codes.push_back(sum % MOD);
    }
    for (int i = 0; i < k; i++) {
        ull sum = 0;
        for (int j = 0; j < k; j++) addTo(sum, poly[j] * codes[i + j]);
        later[i] = sum % MOD;
    }
    return later;
}

// The visits come with increasing days. Return the code of day d.
ull vatOnDay(const vector<ull>& rule, const vector<ull>& first, const vector<Visit>& visits, long long d) {
    long long today = rule.size();
    if (d <= today) return first[d - 1];
    vector<ull> window = first;
    for (auto& visit : visits) {
        window = advance(rule, window, visit.day - today);
        fill(window.begin(), window.end(), 0);
        window.back() = visit.value;
        today = visit.day;
    }
    return advance(rule, window, d - today).back();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, m;
    long long d;
    cin >> k >> m >> d;
    vector<ull> rule(k), first(k);
    for (auto& x : rule) cin >> x;
    for (auto& x : first) cin >> x;
    vector<Visit> visits(m);
    for (auto& v : visits) cin >> v.day >> v.value;
    cout << vatOnDay(rule, first, visits, d) << '\n';
    return 0;
}
