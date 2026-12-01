#include <bits/stdc++.h>
using namespace std;

// Bug: the interest is worked out with a double, balance * (r / 10000.0), and then
// cut down to whole paise. r / 10000.0 is not exact in binary, so when the true
// interest is a whole number of paise the product can land just below it, and the
// cut loses 1 paisa (1000.00 rupees at r = 45 gives 4.49 instead of 4.50).
string rupees(long long p) {
    string paise = to_string(p % 100);
    if (paise.size() < 2) paise = "0" + paise;
    return to_string(p / 100) + "." + paise;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    long long bal = 0, fees = 0, earned = 0;
    int done = 0;
    string out;
    for (int i = 0; i < q; i++) {
        string cmd;
        cin >> cmd;
        if (cmd == "DEPOSIT") {
            long long x;
            cin >> x;
            bal += x;
            out += rupees(bal) + "\n";
        } else if (cmd == "WITHDRAW") {
            long long x;
            cin >> x;
            long long fee = done < 3 ? 0 : 1500;
            if (bal >= x + fee) {
                bal -= x + fee;
                done++;
                fees += fee;
                out += rupees(bal) + "\n";
            } else {
                out += "REJECTED\n";
            }
        } else if (cmd == "INTEREST") {
            long long r;
            cin >> r;
            long long add = (long long)floor(bal * (r / 10000.0));
            bal += add;
            earned += add;
            out += rupees(add) + "\n";
        } else {
            out += rupees(bal) + " " + rupees(earned) + " " + rupees(fees) + "\n";
        }
    }
    cout << out;
    return 0;
}
