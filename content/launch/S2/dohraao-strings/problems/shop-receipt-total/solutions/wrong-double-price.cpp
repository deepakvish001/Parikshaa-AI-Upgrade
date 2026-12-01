#include <bits/stdc++.h>
using namespace std;

// Wrong: reads the price as a double. 0.29 is stored as 0.28999999..., and (long long)(total * 100)
// cuts the fraction off, so the total in paise comes out one paisa short.
int main() {
    int n;
    cin >> n;
    double total = 0;
    for (int i = 0; i < n; i++) {
        string item;
        int qty;
        double price;
        cin >> item >> qty >> price;
        total += qty * price;
    }
    long long paise = (long long)(total * 100);
    printf("%lld\n%.2f\n", paise, total);
    return 0;
}
