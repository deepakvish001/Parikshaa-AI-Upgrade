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
    string mainDish;
    optional<int> rotiCount; // empty: not said
    optional<bool> withCurd;
    string riceKind = "none";
    int spiceLevel = 2;
    vector<string> extras;

public:
    explicit ThaliBuilder(const string& sabzi) : mainDish(sabzi) {}
    ThaliBuilder& rotis(int count) {
        rotiCount = count;
        return *this;
    }
    ThaliBuilder& rice(const string& kind) {
        riceKind = kind;
        return *this;
    }
    ThaliBuilder& spice(int level) {
        spiceLevel = level;
        return *this;
    }
    ThaliBuilder& curd(bool wanted) {
        withCurd = wanted;
        return *this;
    }
    ThaliBuilder& extra(const string& name) {
        extras.push_back(name);
        return *this;
    }
    Thali build() const {
        int finalRotis = rotiCount.value_or(riceKind == "none" ? 4 : 2);
        bool finalCurd = withCurd.value_or(spiceLevel >= 4);
        return Thali(mainDish, finalRotis, riceKind, spiceLevel, finalCurd, extras);
    }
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
