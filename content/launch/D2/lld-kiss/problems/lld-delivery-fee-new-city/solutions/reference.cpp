#include <bits/stdc++.h>
using namespace std;

struct City {
    int base, perKm, maxKm, freeFrom;
};

class DeliveryDesk {
    static constexpr int LEAST_ORDER = 99;
    map<string, City> cities{{"pune", {20, 5, 12, 500}}, {"nashik", {15, 4, 8, 400}}};

public:
    bool openCity(const string& name, int base, int perKm, int maxKm, int freeFrom) {
        return cities.insert({name, City{base, perKm, maxKm, freeFrom}}).second;
    }

    int fee(const string& city, int total, int km) const {
        auto found = cities.find(city);
        if (found == cities.end() || total < LEAST_ORDER) return -1;
        const City& rates = found->second;
        if (km > rates.maxKm) return -1;
        if (total >= rates.freeFrom) return 0;
        return rates.base + rates.perKm * km;
    }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    DeliveryDesk desks[2];
    while (q--) {
        string command, city;
        int number, a, b, c, d;
        cin >> command >> number >> city >> a >> b;
        DeliveryDesk& desk = desks[number - 1];
        if (command == "open") {
            cin >> c >> d;
            cout << (desk.openCity(city, a, b, c, d) ? "opened" : "refused") << "\n";
        } else {
            cout << desk.fee(city, a, b) << "\n";
        }
    }
}
