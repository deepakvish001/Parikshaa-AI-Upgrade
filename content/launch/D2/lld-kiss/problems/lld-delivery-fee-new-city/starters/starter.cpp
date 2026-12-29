#include <bits/stdc++.h>
using namespace std;

class DeliveryDesk {
public:
    bool openCity(const string& name, int base, int perKm, int maxKm, int freeFrom) {
        return false; // TODO
    }

    int fee(const string& city, int total, int km) const {
        if (total >= 99) {
            if (city == "pune") {
                if (km <= 12) {
                    if (total >= 500) {
                        return 0;
                    } else {
                        return 20 + 5 * km;
                    }
                } else {
                    return -1;
                }
            } else {
                if (city == "nashik") {
                    if (km <= 8) {
                        if (total >= 400) {
                            return 0;
                        } else {
                            return 15 + 4 * km;
                        }
                    } else {
                        return -1;
                    }
                } else {
                    return -1;
                }
            }
        } else {
            return -1;
        }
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
