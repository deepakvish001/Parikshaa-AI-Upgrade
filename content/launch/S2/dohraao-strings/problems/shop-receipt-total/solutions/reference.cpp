#include <bits/stdc++.h>
using namespace std;

// Read the price as text: the digits before the dot are rupees, the two after it are paise.
long long priceToPaise(const string& price) {
    int dot = (int)price.find('.');
    long long rupees = 0;
    for (int i = 0; i < dot; i++) rupees = rupees * 10 + (price[i] - '0');
    long long paise = (price[dot + 1] - '0') * 10 + (price[dot + 2] - '0');
    return rupees * 100 + paise;
}

// Paise part always with two digits: 5505 paise is 55.05, not 55.5.
string asRupees(long long total) {
    long long p = total % 100;
    return to_string(total / 100) + "." + (p < 10 ? "0" : "") + to_string(p);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        string item, price;
        long long qty;
        cin >> item >> qty >> price;
        long long pricePaise = priceToPaise(price);  // viz: parse
        total += qty * pricePaise;                   // viz: add
    }
    cout << total << '\n' << asRupees(total) << '\n';
    return 0;
}
