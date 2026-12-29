#include <bits/stdc++.h>
using namespace std;

class Thali {
    string sabzi;
    int rotis;
    string rice;
    int spice;
    bool curd;
    vector<string> extras;

public:
    Thali(string sabzi, int rotis, string rice, int spice, bool curd, vector<string> extras)
        : sabzi(move(sabzi)), rotis(rotis), rice(move(rice)), spice(spice), curd(curd), extras(move(extras)) {}
    string show() const {
        int price = 60 + 8 * rotis + 20 * (int)extras.size() + (rice == "none" ? 0 : 30) + (curd ? 15 : 0);
        string more;
        for (const auto& x : extras) more += (more.empty() ? "" : " ") + x;
        return sabzi + " rotis " + to_string(rotis) + " rice " + rice + " spice " + to_string(spice) + " curd " +
               (curd ? "yes" : "no") + " extras " + (more.empty() ? "-" : more) + " price " + to_string(price);
    }
};

class ThaliBuilder {
public:
    explicit ThaliBuilder(const string& sabzi) {} // TODO
    ThaliBuilder& rotis(int count) { return *this; }
    ThaliBuilder& rice(const string& kind) { return *this; }
    ThaliBuilder& spice(int level) { return *this; }
    ThaliBuilder& curd(bool wanted) { return *this; }
    ThaliBuilder& extra(const string& name) { return *this; }
    Thali build() const { return Thali("", 0, "", 0, false, {}); }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, ThaliBuilder> tables;
    for (string t : {"a", "b", "c"}) tables.emplace(t, ThaliBuilder("aloo"));
    while (q--) {
        string name, t, x;
        int n;
        cin >> name >> t;
        ThaliBuilder& order = tables.at(t);
        if (name == "new") { cin >> x; order = ThaliBuilder(x); }
        else if (name == "rotis") { cin >> n; order.rotis(n); }
        else if (name == "rice") { cin >> x; order.rice(x); }
        else if (name == "spice") { cin >> n; order.spice(n); }
        else if (name == "curd") { cin >> x; order.curd(x == "yes"); }
        else if (name == "extra") { cin >> x; order.extra(x); }
        else if (name == "light") order.rotis(0).rice("jeera").extra("salad");
        else cout << order.build().show() << "\n";
    }
}
