#include <bits/stdc++.h>
using namespace std;

// Story: a plate costs 40 rupees, a thali 70. Each order is a type ('P' or 'T') and a quantity.
// Input: n, then n lines "type qty". Output: the total bill.
long long priceOf(char type) {
    if (type == 'P') return 40;
    return 70;
}

int main() {
    int n;
    cin >> n;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        char type;
        long long qty;
        cin >> type >> qty;
        total += priceOf(type) * qty;
    }
    cout << total << '\n';
    return 0;
}
