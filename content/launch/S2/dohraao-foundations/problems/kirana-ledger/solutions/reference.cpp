#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long balance = 0;  // up to 3·10^4 · 10^9 = 3·10^13: needs 64 bits
    long long bestSpend = 0;
    string bestItem = "NONE";
    for (int k = 0; k < n; k++) {
        char sign;
        long long amount;
        string item;
        cin >> sign >> amount >> item;
        balance += (sign == '+') ? amount : -amount;  // viz: money
        if (sign == '-' && amount > bestSpend) {  // strict >, so the first biggest spend stays
            bestSpend = amount;
            bestItem = item;  // viz: spend
        }
    }
    cout << balance << '\n' << bestItem << '\n';
    return 0;
}
