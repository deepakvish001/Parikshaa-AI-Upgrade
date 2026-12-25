#include <algorithm>
#include <iostream>
#include <iterator>
#include <map>
#include <set>
#include <string>
#include <utility>
using namespace std;

// Write the class PriceBoard here with post, withdraw, range, within and items.
class PriceBoard {
public:
    void post(const string& item, int price) {}
    bool withdraw(const string& item, int price) { return false; }
    pair<int, int> range(const string& item) { return {-1, -1}; }
    int within(const string& item, int budget) { return -1; }
    int items() { return 0; }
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
