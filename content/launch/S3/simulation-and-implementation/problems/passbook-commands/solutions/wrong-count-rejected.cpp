#include <bits/stdc++.h>
using namespace std;

// Bug: the withdrawal counter goes up before the balance check, so a REJECTED
// withdrawal uses up 1 of the 3 free ones. The statement counts only successful
// withdrawals, so the fee starts too early.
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
    int tries = 0;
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
            long long fee = tries < 3 ? 0 : 1500;
            tries++;
            if (bal >= x + fee) {
                bal -= x + fee;
                fees += fee;
                out += rupees(bal) + "\n";
            } else {
                out += "REJECTED\n";
            }
        } else if (cmd == "INTEREST") {
            long long r;
            cin >> r;
            long long add = bal * r / 10000;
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
