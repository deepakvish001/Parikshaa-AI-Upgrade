#include <bits/stdc++.h>
using namespace std;

// buyers holds (mask, need), questions holds (g, v). Return the answers.
vector<long long> whatIf(int k, const vector<long long>& stock, const vector<pair<int, long long>>& buyers,
                         const vector<pair<int, long long>>& questions) {
    int size = 1 << k;
    vector<long long> inside(size, 0), have(size, 0);
    long long total = 0;
    for (auto [mask, need] : buyers) {
        inside[mask] += need;
        total += need;
    }
    for (int g = 0; g < k; g++)
        for (int c = 0; c < size; c++)
            if (c >> g & 1) {
                inside[c] += inside[c ^ (1 << g)];
                have[c] = have[c ^ (1 << g)] + stock[g];
            }
    vector<long long> without(k, LLONG_MAX), withIt(k, LLONG_MAX);
    for (int g = 0; g < k; g++) {
        for (int c = 0; c < size; c++) {
            long long value = have[c] + total - inside[c];
            if (c >> g & 1) withIt[g] = std::min(withIt[g], value - stock[g]);
            else without[g] = std::min(without[g], value);
        }  // viz: split
    }
    vector<long long> out;
    for (auto [g, v] : questions) out.push_back(std::min(without[g], withIt[g] + v));  // viz: ask
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, n, q;
    cin >> k >> n >> q;
    vector<long long> stock(k);
    for (auto& s : stock) cin >> s;
    vector<pair<int, long long>> buyers(n), questions(q);
    for (auto& p : buyers) cin >> p.first >> p.second;
    for (auto& p : questions) cin >> p.first >> p.second;
    for (long long x : whatIf(k, stock, buyers, questions)) cout << x << '\n';
    return 0;
}
