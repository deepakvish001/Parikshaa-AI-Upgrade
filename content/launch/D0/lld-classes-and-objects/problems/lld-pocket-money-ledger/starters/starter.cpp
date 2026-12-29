#include <bits/stdc++.h>
using namespace std;

class Ledger {
public:
    explicit Ledger(string owner) {} // TODO
    string owner() const { return ""; }
    void earn(int amount, const string& note) {}
    bool spend(int amount, const string& note) { return false; }
    bool sendTo(Ledger& other, int amount) { return false; }
    int balance() const { return 0; }
    vector<string> history() const { return {}; }
};

// ---- The program around your classes. ----
int main() {
    int q, amount;
    cin >> q;
    map<string, unique_ptr<Ledger>> ledgers;
    unordered_map<const Ledger*, string> labels;
    while (q--) {
        string command, id, word;
        cin >> command >> id;
        if (command == "open") {
            cin >> word;
            ledgers[id] = make_unique<Ledger>(word);
            continue;
        }
        Ledger& ledger = *ledgers[id];
        if (command == "earn") { cin >> amount >> word; ledger.earn(amount, word); }
        else if (command == "spend") { cin >> amount >> word; cout << (ledger.spend(amount, word) ? "ok" : "refused") << "\n"; }
        else if (command == "send") { cin >> word >> amount; cout << (ledger.sendTo(*ledgers[word], amount) ? "ok" : "refused") << "\n"; }
        else if (command == "balance") cout << ledger.balance() << "\n";
        else if (command == "history") {
            auto&& lines = ledger.history();
            for (size_t i = 0; i < lines.size(); i++) cout << (i ? ", " : "") << lines[i];
            cout << (lines.empty() ? "-\n" : "\n");
        }
        else if (command == "label") { cin >> word; labels[&ledger] = word; }
        else cout << (labels.count(&ledger) ? labels[&ledger] : "-") << "\n";
    }
}
