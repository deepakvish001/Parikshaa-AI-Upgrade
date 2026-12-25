#include <bits/stdc++.h>
using namespace std;

// value and mint are 0-based; event i is (type[i], a[i], b[i]) as in the input. Return the totals.
vector<long long> trayTotals(const vector<int>& value, const vector<int>& mint, const vector<int>& type, const vector<int>& a, const vector<int>& b) {
    int n = value.size();
    int limit = (int)sqrt((double)n);
    int width = limit + 1, blocks = (n - 1) / width + 1;
    vector<vector<int>> trays(n + 1), heavy(n + 1);
    for (int i = 0; i < n; i++) trays[mint[i]].push_back(i);
    for (int m = 1; m <= n; m++) {
        if ((int)trays[m].size() <= limit) continue;
        heavy[m].assign(blocks, 0);
        for (int i : trays[m]) heavy[m][i / width]++;
    }
    vector<long long> total(blocks, 0), added(n + 1, 0), out;
    for (int i = 0; i < n; i++) total[i / width] += value[i];
    auto plain = [&](int low, int high) {
        long long sum = 0;
        for (int i = low; i < high; i++) sum += value[i] + added[mint[i]];
        return sum;
    };
    for (size_t e = 0; e < type.size(); e++) {
        if (type[e] == 1) {
            int m = a[e];
            long long d = b[e];
            added[m] += d;  // viz: raise
            if (!heavy[m].empty()) {
                for (int k = 0; k < blocks; k++) total[k] += d * heavy[m][k];
            } else {
                for (int i : trays[m]) total[i / width] += d;
            }
        } else {
            int low = a[e] - 1, high = b[e] - 1;
            int first = low / width, last = high / width;
            long long answer = 0;
            if (first == last) {
                answer = plain(low, high + 1);
            } else {
                answer = plain(low, (first + 1) * width) + plain(last * width, high + 1);
                for (int k = first + 1; k < last; k++) answer += total[k];
            }
            out.push_back(answer);  // viz: ask
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> value(n), mint(n), type(q), a(q), b(q);
    for (int& v : value) cin >> v;
    for (int& m : mint) cin >> m;
    for (int i = 0; i < q; i++) cin >> type[i] >> a[i] >> b[i];
    for (long long v : trayTotals(value, mint, type, a, b)) cout << v << '\n';
    return 0;
}
