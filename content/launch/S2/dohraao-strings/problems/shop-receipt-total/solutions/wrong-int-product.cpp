#include <bits/stdc++.h>
using namespace std;

// Wrong: qty and the price in paise are both int, so qty * pricePaise is worked out in int before it
// is added to the long long total. 1000 * 9999999 paise does not fit in an int and overflows.
int priceToPaise(const string& price) {
    int dot = (int)price.find('.');
    int rupees = 0;
    for (int i = 0; i < dot; i++) rupees = rupees * 10 + (price[i] - '0');
    return rupees * 100 + (price[dot + 1] - '0') * 10 + (price[dot + 2] - '0');
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        string item, price;
        int qty;
        cin >> item >> qty >> price;
        int pricePaise = priceToPaise(price);
        total += qty * pricePaise;
    }
    long long p = total % 100;
    cout << total << '\n' << total / 100 << '.' << (p < 10 ? "0" : "") << p << '\n';
    return 0;
}
