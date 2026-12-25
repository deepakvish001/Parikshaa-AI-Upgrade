#include <iostream>
#include <map>
#include <optional>
#include <string>
#include <vector>
using namespace std;

optional<int> billTotal(const map<string, int>& prices, const vector<string>& basket) {
    int sum = 0;
    for (const string& name : basket) {
        auto it = prices.find(name);
        if (it == prices.end()) return nullopt;
        sum += it->second;
    }
    if (sum == 0) return nullopt;
    return sum;
}

int main() {
    int n, q;
    cin >> n >> q;
    map<string, int> prices;
    for (int i = 0; i < n; i++) {
        string name;
        int price;
        cin >> name >> price;
        prices[name] = price;
    }
    while (q--) {
        int k;
        cin >> k;
        vector<string> basket(k);
        for (string& name : basket) cin >> name;
        optional<int> total = billTotal(prices, basket);
        if (total)
            cout << "total " << *total << '\n';
        else
            cout << "no bill\n";
    }
    return 0;
}
