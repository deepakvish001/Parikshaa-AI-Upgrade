#include <bits/stdc++.h>
using namespace std;

// asks[j] is {l, r, target}. Return the smallest ceiling for each, or -1.
vector<long long> fineCeilings(const vector<int>& fines, const vector<array<long long, 3>>& asks) {
    int n = fines.size(), size = 1;
    while (size < n) size *= 2;
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return fines[a] < fines[b]; });
    vector<vector<int>> rolls(2 * size);
    vector<vector<long long>> paid(2 * size);
    vector<long long> high(2 * size, fines[order[n - 1]]);
    for (int k = 0; k < n; k++) {
        rolls[size + k] = {order[k] + 1};
        high[size + k] = fines[order[k]];
    }
    for (int v = size - 1; v > 0; v--) {
        merge(rolls[2 * v].begin(), rolls[2 * v].end(), rolls[2 * v + 1].begin(), rolls[2 * v + 1].end(), back_inserter(rolls[v]));
        high[v] = high[2 * v + 1];
    }
    for (int v = 1; v < 2 * size; v++) {
        paid[v].assign(1, 0);
        for (int i : rolls[v]) paid[v].push_back(paid[v].back() + fines[i - 1]);
    }
    vector<long long> out;
    for (auto& [l, r, target] : asks) {
        long long many = r - l + 1, full = 0, low = 0;
        if (paid[1][r] - paid[1][l - 1] <= target) {
            out.push_back(-1);
            continue;
        }
        int v = 1;
        while (v < size) {
            v *= 2;
            int a = lower_bound(rolls[v].begin(), rolls[v].end(), l) - rolls[v].begin();
            int b = upper_bound(rolls[v].begin(), rolls[v].end(), r) - rolls[v].begin();
            long long money = paid[v][b] - paid[v][a];
            if (low + money + high[v] * (many - full - (b - a)) < target) {
                full += b - a;
                low += money;  // viz: full
                v++;
            }
        }
        long long rest = many - full;
        out.push_back((target - low + rest - 1) / rest);  // viz: cap
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> fines(n);
    for (int& f : fines) cin >> f;
    vector<array<long long, 3>> asks(q);
    for (auto& a : asks) cin >> a[0] >> a[1] >> a[2];
    for (long long c : fineCeilings(fines, asks)) cout << c << '\n';
    return 0;
}
