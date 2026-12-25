#include <iostream>
#include <map>
#include <string>
using namespace std;

class CouponBook {
    map<string, int> book;

public:
    void buy(const string& name, int k) {
        book[name] += k;
    }
    bool use(const string& name) {
        auto it = book.find(name);
        if (it == book.end() || it->second == 0) return false;
        if (--it->second == 0) book.erase(it);
        return true;
    }
    int ask(const string& name) {
        auto it = book.find(name);
        if (it == book.end()) return -1;
        return it->second;
    }
    const map<string, int>& all() const {
        return book;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    CouponBook coupons;
    while (q--) {
        string cmd, name;
        cin >> cmd >> name;
        if (cmd == "buy") {
            int k;
            cin >> k;
            coupons.buy(name, k);
        } else if (cmd == "use") {
            cout << (coupons.use(name) ? "yes" : "no") << '\n';
        } else {
            cout << coupons.ask(name) << '\n';
        }
    }
    cout << coupons.all().size() << '\n';
    for (const auto& row : coupons.all()) cout << row.first << ' ' << row.second << '\n';
    return 0;
}
