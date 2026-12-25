#include <bits/stdc++.h>
using namespace std;

// due[i] and price[i] belong to order i (0-based). Return the n answers.
vector<int> lowestPrices(int n, const vector<int>& due, const vector<int>& price) {
    vector<int> day(n), order(n), freeDay(n + 1), chosen(n, 0);
    for (int i = 0; i < n; i++) day[i] = min(due[i], n);
    iota(order.begin(), order.end(), 0);
    iota(freeDay.begin(), freeDay.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return price[a] > price[b]; });
    for (int i : order) {
        int x = day[i];
        while (freeDay[x] != x) x = freeDay[x] = freeDay[freeDay[x]];
        if (x) {
            chosen[i] = 1;
            freeDay[x] = x - 1;
        }
    }
    const int INF = 1000000000;
    vector<int> cnt(n + 2, 0), least(n + 2, INF), full(n + 2, n + 1), dearest(n + 2, 0);
    for (int i = 0; i < n; i++) {
        if (!chosen[i]) continue;
        cnt[day[i]]++;
        least[day[i]] = min(least[day[i]], price[i]);
    }
    for (int t = 1; t <= n; t++) {
        cnt[t] += cnt[t - 1];
        least[t] = min(least[t], least[t - 1]);
    }
    for (int t = n; t >= 1; t--) full[t] = cnt[t] == t ? t : full[t + 1];
    for (int i = 0; i < n; i++) {
        if (chosen[i]) continue;
        int f = full[day[i]];
        dearest[f] = max(dearest[f], price[i]);
    }
    for (int t = n; t >= 1; t--) dearest[t] = max(dearest[t], dearest[t + 1]);
    vector<int> result(n);
    for (int i = 0; i < n; i++) {
        result[i] = chosen[i] ? dearest[day[i]] : least[full[day[i]]];  // viz: ask
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> due(n), price(n);
    for (int i = 0; i < n; i++) cin >> due[i] >> price[i];
    vector<int> answer = lowestPrices(n, due, price);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
