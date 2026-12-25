#include <bits/stdc++.h>
using namespace std;

pair<int, int> firstToy(int n, int money, const vector<int>& price) {
    for (int i = 0; i < n; i++) {
        if (price[i] <= money) return {i + 1, money - price[i]};  // viz: look
    }
    return {-1, money};
}

int main() {
    int n, money;
    cin >> n >> money;
    vector<int> price(n);
    for (int& v : price) cin >> v;
    auto [position, left] = firstToy(n, money, price);
    cout << position << ' ' << left << '\n';
    return 0;
}
