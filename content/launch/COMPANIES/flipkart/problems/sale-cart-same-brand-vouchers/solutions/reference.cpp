#include <bits/stdc++.h>
using namespace std;

// Unit i has brand[i] and price[i]. Return the smallest amount to pay.
long long cartTotal(int n, int k, int c, const vector<int>& brand, const vector<int>& price) {
    unordered_map<int, vector<int>> groups;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        groups[brand[i]].push_back(price[i]);  // viz: put
        total += price[i];
    }
    vector<int> savings;
    for (auto& entry : groups) {
        vector<int>& prices = entry.second;
        sort(prices.rbegin(), prices.rend());
        for (size_t at = k - 1; at < prices.size(); at += k) savings.push_back(prices[at]);
    }
    sort(savings.rbegin(), savings.rend());
    for (int i = 0; i < (int)savings.size() && i < c; i++) total -= savings[i];
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, c;
    cin >> n >> k >> c;
    vector<int> brand(n), price(n);
    for (int i = 0; i < n; i++) cin >> brand[i] >> price[i];
    cout << cartTotal(n, k, c, brand, price) << '\n';
    return 0;
}
