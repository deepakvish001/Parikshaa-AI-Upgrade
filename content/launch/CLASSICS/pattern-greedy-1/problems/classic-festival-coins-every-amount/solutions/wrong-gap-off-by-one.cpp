#include <bits/stdc++.h>
using namespace std;

int fewestCoins(const vector<int>& coins, long long amount) {
    long long reach = 0;
    size_t used = 0;
    int bought = 0;
    while (reach < amount) {
        if (used < coins.size() && coins[used] <= reach) {  // viz: grow
            reach += coins[used];
            used++;
        } else {
            reach += reach + 1;  // the missing value
            bought++;
        }
    }
    return bought;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    long long amount;
    cin >> m >> amount;
    vector<int> coins(m);
    for (int& c : coins) cin >> c;
    cout << fewestCoins(coins, amount) << '\n';
    return 0;
}
