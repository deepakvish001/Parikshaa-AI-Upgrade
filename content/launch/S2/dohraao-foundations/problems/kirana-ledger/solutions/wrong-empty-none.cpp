#include <bits/stdc++.h>
using namespace std;

// Wrong: starts the best item as an empty string and prints it as it is, so a day with no "-" entry prints an empty line instead of NONE.
int main() {
    int n;
    cin >> n;
    long long balance = 0, bestSpend = 0;
    string bestItem = "";
    for (int k = 0; k < n; k++) {
        string sign, item;
        long long amount;
        cin >> sign >> amount >> item;
        balance += (sign == "+") ? amount : -amount;
        if (sign == "-" && amount > bestSpend) {
            bestSpend = amount;
            bestItem = item;
        }
    }
    cout << balance << '\n' << bestItem << '\n';
    return 0;
}
