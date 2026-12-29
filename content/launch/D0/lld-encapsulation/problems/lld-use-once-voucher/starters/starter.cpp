#include <bits/stdc++.h>
using namespace std;

class Voucher {
public:
    Voucher(const string& code, int worth) {} // TODO
    int redeem(const string& attempt) { return 0; }
    string state() const { return ""; }
    string label() const { return ""; }
    bool sameCode(const Voucher& other) const { return false; }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<Voucher>> vouchers;
    while (q--) {
        string name, who, word;
        cin >> name >> who;
        if (name == "make") {
            int worth;
            cin >> word >> worth;
            vouchers[who] = make_unique<Voucher>(word, worth);
            continue;
        }
        Voucher& voucher = *vouchers.at(who);
        if (name == "redeem") { cin >> word; cout << voucher.redeem(word) << "\n"; }
        else if (name == "same") { cin >> word; cout << (voucher.sameCode(*vouchers.at(word)) ? "yes" : "no") << "\n"; }
        else cout << (name == "state" ? voucher.state() : voucher.label()) << "\n";
    }
}
