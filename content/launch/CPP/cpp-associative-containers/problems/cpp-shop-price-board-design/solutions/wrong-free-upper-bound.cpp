#include <algorithm>
#include <iostream>
#include <iterator>
#include <map>
#include <set>
#include <string>
#include <utility>
using namespace std;

class PriceBoard {
    map<string, multiset<int>> board;

public:
    void post(const string& item, int price) {
        board[item].insert(price);
    }
    bool withdraw(const string& item, int price) {
        auto row = board.find(item);
        if (row == board.end()) return false;
        auto one = row->second.find(price);
        if (one == row->second.end()) return false;
        row->second.erase(one);
        if (row->second.empty()) board.erase(row);
        return true;
    }
    pair<int, int> range(const string& item) {
        auto row = board.find(item);
        if (row == board.end()) return {-1, -1};
        return {*row->second.begin(), *row->second.rbegin()};
    }
    int within(const string& item, int budget) {
        auto row = board.find(item);
        if (row == board.end()) return -1;
        auto it = upper_bound(row->second.begin(), row->second.end(), budget);
        if (it == row->second.begin()) return -1;
        return *prev(it);
    }
    int items() {
        return (int)board.size();
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    PriceBoard shop;
    int q;
    cin >> q;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 5) {
            cout << shop.items() << '\n';
            continue;
        }
        string item;
        cin >> item;
        if (kind == 3) {
            pair<int, int> r = shop.range(item);
            cout << r.first << ' ' << r.second << '\n';
            continue;
        }
        int value;
        cin >> value;
        if (kind == 1) shop.post(item, value);
        else if (kind == 2) cout << (shop.withdraw(item, value) ? "yes" : "no") << '\n';
        else cout << shop.within(item, value) << '\n';
    }
    return 0;
}
