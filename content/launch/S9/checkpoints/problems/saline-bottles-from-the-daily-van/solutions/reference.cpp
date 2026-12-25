#include <bits/stdc++.h>
using namespace std;

// need[i], stock[i], price[i] describe day i. Return the smallest cost, or -1.
long long cheapestSupply(int n, const vector<int>& need, const vector<int>& stock, const vector<int>& price) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> offers;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        offers.push({price[i], stock[i]});
        int want = need[i];
        while (want > 0 && !offers.empty()) {
            auto [cost, left] = offers.top();
            offers.pop();
            int take = min(want, left);
            total += (long long)take * cost;
            want -= take;
            if (left > take) offers.push({cost, left - take});
        }
        if (want > 0) return -1;  // viz: day
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> need(n), stock(n), price(n);
    for (int i = 0; i < n; i++) cin >> need[i] >> stock[i] >> price[i];
    cout << cheapestSupply(n, need, stock, price) << '\n';
    return 0;
}
