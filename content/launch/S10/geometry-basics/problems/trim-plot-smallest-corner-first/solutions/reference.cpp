#include <bits/stdc++.h>
using namespace std;

// Stone i + 1 is at (x[i], y[i]). Return {last stone removed, saplings}.
pair<long long, long long> trimPlot(int k, const vector<long long>& x, const vector<long long>& y) {
    int n = x.size();
    vector<int> before(n), after(n);
    for (int i = 0; i < n; i++) before[i] = (i + n - 1) % n, after[i] = (i + 1) % n;
    auto ear = [&](int i) {
        int a = before[i], c = after[i];
        return llabs((x[i] - x[a]) * (y[c] - y[a]) - (y[i] - y[a]) * (x[c] - x[a]));
    };
    vector<long long> area(n);
    set<pair<long long, int>> order;
    for (int i = 0; i < n; i++) order.insert({area[i] = ear(i), i});
    long long last = 0;
    for (int step = 0; step < k; step++) {
        int i = order.begin()->second;
        order.erase(order.begin());
        last = i + 1;
        int a = before[i], c = after[i];
        after[a] = c;
        before[c] = a;
        for (int j : {a, c}) {
            order.erase({area[j], j});
            order.insert({area[j] = ear(j), j});  // viz: cut
        }
    }
    int start = order.begin()->second, i = start;
    long long twice = 0, edge = 0;
    do {
        int j = after[i];
        twice += x[i] * y[j] - y[i] * x[j];
        edge += std::gcd(x[j] - x[i], y[j] - y[i]);
        i = j;
    } while (i != start);
    return {last, (llabs(twice) - edge) / 2 + 1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    auto [last, saplings] = trimPlot(k, x, y);
    cout << last << ' ' << saplings << '\n';
    return 0;
}
