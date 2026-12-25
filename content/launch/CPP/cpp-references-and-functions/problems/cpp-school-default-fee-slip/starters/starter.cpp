#include <iostream>
using namespace std;

// Write fee here and choose the right default values.
int fee(int cls, int months = 0, int percent = 0, int bus = 0) {
    return 0;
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
