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

ull vatOnDay(const vector<ull>& rule, const vector<ull>& first, const vector<Visit>& visits, long long d) {
    int size = rule.size();
    if (d <= size) return first[d - 1];
    vector<vector<vector<ull>>> powers(1, vector<vector<ull>>(size, vector<ull>(size, 0)));
    for (int i = 0; i + 1 < size; i++) powers[0][i][i + 1] = 1;
    for (int j = 0; j < size; j++) powers[0][size - 1][j] = rule[size - 1 - j];
    for (int b = 1; (d >> b) > 0; b++) {
        vector<vector<ull>> next(size, vector<ull>(size, 0));
        auto& p = powers.back();
        for (int i = 0; i < size; i++)
            for (int h = 0; h < size; h++)
                if (p[i][h])
                    for (int j = 0; j < size; j++) next[i][j] = (next[i][j] + p[i][h] * p[h][j]) % MOD;
        powers.push_back(next);
    }
    vector<ull> state = first;
    long long now = size;
    auto jump = [&](long long gap) {
        for (int b = 0; (gap >> b) > 0; b++) {
            if (!(gap >> b & 1)) continue;
            vector<ull> after(size, 0);
            for (int i = 0; i < size; i++)
                for (int j = 0; j < size; j++) after[i] = (after[i] + powers[b][i][j] * state[j]) % MOD;
            state = after;
        }
    };
    for (auto& visit : visits) {
        jump(visit.day - now);
        state.back() = visit.value;
        now = visit.day;
    }
    jump(d - now);
    return state.back();
}

ull unusedAnswer(const vector<ull>& rule, const vector<ull>& first, const vector<Visit>& visits, long long d) {
    long long today = rule.size();
    if (d <= today) return first[d - 1];
    vector<ull> window = first;
    for (auto& visit : visits) {
        window = advance(rule, window, visit.day - today);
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
