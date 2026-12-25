#include <iostream>
using namespace std;

int fee(int cls, int months = 3, int percent = 0, int bus = 400) {
    int tuition = 500 + 45 * cls;
    int off = tuition * percent / 100;
    return months * (tuition + bus) - months * tuition * percent / 100;
}

int main() {
    int q;
    cin >> q;
    long long total = 0;
    while (q--) {
        int k, cls, months, percent, bus;
        cin >> k >> cls;
        int amount;
        if (k == 1) {
            amount = fee(cls);
        } else if (k == 2) {
            cin >> months;
            amount = fee(cls, months);
        } else if (k == 3) {
            cin >> months >> percent;
            amount = fee(cls, months, percent);
        } else {
            cin >> months >> percent >> bus;
            amount = fee(cls, months, percent, bus);
        }
        total += amount;
        cout << amount << '\n';
    }
    cout << total << '\n';
    return 0;
}
