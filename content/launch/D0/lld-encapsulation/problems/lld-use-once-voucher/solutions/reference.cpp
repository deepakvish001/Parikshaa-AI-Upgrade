#include <bits/stdc++.h>
using namespace std;

class Voucher {
    string code;
    int worth;
    string now = "fresh";
    int wrong = 0;

public:
    Voucher(const string& code, int worth) : code(code), worth(worth) {}
    int redeem(const string& attempt) {
        if (now != "fresh") return 0;
        if (attempt == code) {
            now = "used";
            return worth;
        }
        if (++wrong == 3) now = "blocked";
        return 0;
    }
    string state() const { return now; }
    string label() const {
        size_t hidden = code.size() - 2;
        return string(hidden, '*') + code.substr(hidden);
    }
    bool sameCode(const Voucher& other) const { return code == other.code; }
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
