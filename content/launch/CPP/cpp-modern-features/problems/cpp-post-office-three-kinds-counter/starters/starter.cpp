#include <iostream>
#include <string>
#include <variant>
#include <vector>
#include <algorithm>
using namespace std;

struct Letter { int grams; };
struct Parcel { int grams; bool fragile; };
struct MoneyOrder { int rupees; };
struct Returned { long long due; };
using Item = variant<Letter, Parcel, MoneyOrder, Returned>;

// Write the visitor Fee, then sendBack and total.
struct Fee {
    long long operator()(const Letter&) const { return 0; }
    long long operator()(const Parcel&) const { return 0; }
    long long operator()(const MoneyOrder&) const { return 0; }
    long long operator()(const Returned&) const { return 0; }
};
Item sendBack(const Item& item) { return item; }
long long total(const vector<Item>& trays) { return 0; }

Item readItem() {
    char kind;
    int a;
    cin >> kind >> a;
    if (kind == 'L') return Letter{a};
    if (kind == 'P') {
        int f;
        cin >> f;
        return Parcel{a, f == 1};
    }
    return MoneyOrder{a};
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<Item> trays;
    for (int i = 0; i < n; i++) trays.push_back(readItem());
    while (q--) {
        string c;
        cin >> c;
        if (c == "total") {
            cout << total(trays) << '\n';
            continue;
        }
        int k;
        cin >> k;
        if (c == "fee") {
            cout << visit(Fee{}, trays[k - 1]) << '\n';
        } else if (c == "back") {
            trays[k - 1] = sendBack(trays[k - 1]);
            cout << visit(Fee{}, trays[k - 1]) << '\n';
        } else {
            trays[k - 1] = readItem();
        }
    }
    int returned = 0;
    for (const Item& item : trays) returned += holds_alternative<Returned>(item);
    cout << "returned " << returned << '\n';
}
