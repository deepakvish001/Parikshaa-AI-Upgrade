#include <bits/stdc++.h>
using namespace std;

// price[0] is the price of digit 1. Return the number as a string.
string largestNumber(const vector<int>& price, int budget) {
    vector<int> most(budget + 1, 0);
    most[0] = 0;
    for (int money = 1; money <= budget; money++) {
        int longest = 0;
        for (int cost : price)
            if (cost <= money && most[money - cost] >= 0) longest = std::max(longest, most[money - cost] + 1);
        most[money] = longest;  // viz: fill
    }
    if (most[budget] <= 0) return "0";
    string digits;
    int money = budget;
    while (money > 0) {
        int before = money;
        for (int d = 9; d >= 1; d--) {
            int cost = price[d - 1];
            if (cost <= money && most[money - cost] == most[money] - 1) {
                digits += char('0' + d);
                money -= cost;
                break;
            }
        }
        if (before == money) break;
    }
    if (digits.empty()) return "0";
    return digits;
}

int main() {
    int budget;
    cin >> budget;
    vector<int> price(9);
    for (int& x : price) cin >> x;
    cout << largestNumber(price, budget) << '\n';
    return 0;
}
