#include <bits/stdc++.h>
using namespace std;

struct Disk {
    inline static map<string, int> rates;
    inline static int reads = 0;

    static map<string, int>& readAll() {
        reads++;
        return rates;
    }
};

class RateBook {
    inline static shared_ptr<RateBook> one;
    map<string, int> rates;

    RateBook() : rates(Disk::readAll()) {}

public:
    static shared_ptr<RateBook> getInstance() {
        if (!one) one.reset(new RateBook());
        return one;
    }
    static bool isMade() { return one != nullptr; }
    static void resetForTests() { one.reset(); }
    int rate(const string& item) const {
        auto it = rates.find(item);
        return it == rates.end() ? 0 : it->second;
    }
    void change(const string& item, int rate) { rates[item] = rate; }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    shared_ptr<RateBook> kept;
    while (q--) {
        string name, item;
        int r;
        cin >> name;
        if (name == "disk") { cin >> item >> r; Disk::rates[item] = r; }
        else if (name == "ask") { cin >> item; cout << RateBook::getInstance()->rate(item) << "\n"; }
        else if (name == "change") { cin >> item >> r; RateBook::getInstance()->change(item, r); }
        else if (name == "made") cout << (RateBook::isMade() ? "yes" : "no") << "\n";
        else if (name == "reset") RateBook::resetForTests();
        else if (name == "reads") cout << Disk::reads << "\n";
        else if (name == "keep") kept = RateBook::getInstance();
        else if (name == "kept") { cin >> item; cout << kept->rate(item) << "\n"; }
        else cout << (kept == RateBook::getInstance() ? "yes" : "no") << "\n";
    }
}
