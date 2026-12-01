#include <bits/stdc++.h>
using namespace std;

// Money in whole paise as long long: the balance reaches 10^15 and
// balance * r reaches 10^18, both inside a signed 64-bit integer.
const int FREE = 3;
const long long FEE = 1500;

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
            out += rupees(bal) + "\n";                                         // viz: deposit
        } else if (cmd == "WITHDRAW") {
            long long x;
            cin >> x;
            long long fee = done < FREE ? 0 : FEE;
            if (bal >= x + fee) {
                bal -= x + fee;
                done++;
                fees += fee;
                out += rupees(bal) + "\n";                                     // viz: withdraw
            } else {
                out += "REJECTED\n";                                           // viz: rejected
            }
        } else if (cmd == "INTEREST") {
            long long r;
            cin >> r;
            long long add = bal * r / 10000;
            bal += add;
            earned += add;
            out += rupees(add) + "\n";                                         // viz: interest
        } else {
            out += rupees(bal) + " " + rupees(earned) + " " + rupees(fees) + "\n";  // viz: print
        }
    }
    cout << out;
    return 0;
}
