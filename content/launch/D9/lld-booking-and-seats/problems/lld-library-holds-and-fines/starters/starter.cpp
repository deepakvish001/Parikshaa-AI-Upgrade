#include <bits/stdc++.h>
using namespace std;

struct FinePolicy {
    virtual ~FinePolicy() = default;
    virtual int fine(int daysLate) const = 0;
};

class DailyFine : public FinePolicy {
public:
    DailyFine(int perDay, int cap) {} // TODO
    int fine(int daysLate) const override { return 0; }
};

class Library {
public:
    Library(shared_ptr<FinePolicy> policy, int loanDays, int limit) {}
    void addCopies(const string& title, int count) {}
    string borrow(const string& member, const string& title, int day) { return ""; }
    int hold(const string& member, const string& title) { return 0; }
    int giveBack(const string& member, const string& title, int day) { return 0; }
    bool dropHold(const string& member, const string& title) { return false; }
    int pay(const string& member, int amount) { return 0; }
    vector<string> waiting(const string& title) const { return {}; }
    vector<string> kept(const string& title) const { return {}; }
};

// ---- The program around your classes. ----
class LumpFine : public FinePolicy {
    int amount;

public:
    explicit LumpFine(int amount) : amount(amount) {}
    int fine(int) const override { return amount; }
};

string show(const vector<string>& list) {
    string text;
    for (const string& x : list) text += (text.empty() ? "" : " ") + x;
    return text.empty() ? "-" : text;
}

int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<Library>> libraries;
    while (q--) {
        string name, key, a, b;
        int n, m;
        cin >> name >> key;
        auto& lib = libraries[key];
        if (name == "open") {
            int x, y;
            cin >> n >> m >> a >> x;
            shared_ptr<FinePolicy> policy = make_shared<LumpFine>(x);
            if (a == "daily") { cin >> y; policy = make_shared<DailyFine>(x, y); }
            lib = make_unique<Library>(policy, n, m);
            continue;
        }
        cin >> a;
        if (name == "copies") { cin >> n; lib->addCopies(a, n); continue; }
        if (name == "borrow") { cin >> b >> n; cout << lib->borrow(a, b, n); }
        else if (name == "back") { cin >> b >> n; cout << lib->giveBack(a, b, n); }
        else if (name == "hold") { cin >> b; cout << lib->hold(a, b); }
        else if (name == "drop") { cin >> b; cout << (lib->dropHold(a, b) ? "yes" : "no"); }
        else if (name == "pay") { cin >> n; cout << lib->pay(a, n); }
        else cout << show(name == "line" ? lib->waiting(a) : lib->kept(a));
        cout << "\n";
    }
}
