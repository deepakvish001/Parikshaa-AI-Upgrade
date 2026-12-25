#include <bits/stdc++.h>
using namespace std;

int main() {
    int m, k;
    cin >> m >> k;
    vector<long long> stock(m), price(m);
    for (auto& s : stock) cin >> s;
    for (auto& p : price) cin >> p;
    vector<tuple<int, int, string, long long>> people;
    for (int i = 0; i < k; i++) {
        string key;
        long long q;
        cin >> key >> q;
        people.push_back({(int)count(key.begin(), key.end(), '1'), i, key, q});
    }
    sort(people.begin(), people.end());
    vector<int> order(m);
    for (int j = 0; j < m; j++) order[j] = j;
    sort(order.begin(), order.end(), [&](int a, int b) { return price[a] > price[b]; });
    long long cost = 0;
    for (auto& [keys, i, key, q] : people) {
        long long cheapest = 0;
        for (int j : order)
            if (key[j] == '1') {
                long long take = min(q, stock[j]);
                stock[j] -= take;
                q -= take;
                cheapest = price[j];
            }
        cost += q * cheapest;
    }
    cout << cost << '\n';
}
