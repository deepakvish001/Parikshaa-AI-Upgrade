#include <bits/stdc++.h>
using namespace std;

struct ChangeMaker {
    virtual ~ChangeMaker() = default;
    virtual vector<int> pick(int amount, map<int, int>& coins) const = 0;
};

class LargestFirst : public ChangeMaker {
public:
    vector<int> pick(int amount, map<int, int>& coins) const override { return {}; } // TODO
};

class SnackMachine {
public:
    explicit SnackMachine(shared_ptr<ChangeMaker> changeMaker) {}
    bool openService() { return false; }
    bool closeService() { return false; }
    bool load(const string& slot, int price, int count) { return false; }
    bool addCoins(int value, int count) { return false; }
    bool insert(int value) { return false; }
    int credit() const { return 0; }
    string buy(const string& slot) { return ""; }
    int cancel() { return 0; }
    vector<int> takeTray() { return {}; }
    int cash() const { return 0; }
};

// ---- The program around your classes. ----
class SmallestFirst : public ChangeMaker {
public:
    vector<int> pick(int amount, map<int, int>& coins) const override {
        vector<int> picked;
        for (auto& [value, count] : coins) {
            while (count > 0 && value <= amount) {
                count--;
                amount -= value;
                picked.push_back(value);
            }
        }
        if (amount != 0) picked.clear();
        return picked;
    }
};

int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<SnackMachine>> machines;
    auto word = [](bool b) { return b ? "yes" : "no"; };
    while (q--) {
        string name, m, s;
        int a, b;
        cin >> name >> m;
        if (name == "new") {
            cin >> s;
            shared_ptr<ChangeMaker> maker;
            if (s == "largest") maker = make_shared<LargestFirst>();
            else maker = make_shared<SmallestFirst>();
            machines[m] = make_unique<SnackMachine>(maker);
            continue;
        }
        SnackMachine& machine = *machines[m];
        if (name == "open") cout << word(machine.openService());
        else if (name == "close") cout << word(machine.closeService());
        else if (name == "load") { cin >> s >> a >> b; cout << word(machine.load(s, a, b)); }
        else if (name == "coins") { cin >> a >> b; cout << word(machine.addCoins(a, b)); }
        else if (name == "insert") { cin >> a; cout << word(machine.insert(a)); }
        else if (name == "buy") { cin >> s; cout << machine.buy(s); }
        else if (name == "cancel") cout << machine.cancel();
        else if (name == "take") {
            vector<int> coins = machine.takeTray();
            if (coins.empty()) cout << "-";
            for (size_t i = 0; i < coins.size(); i++) cout << (i ? " " : "") << coins[i];
        }
        else cout << (name == "credit" ? machine.credit() : machine.cash());
        cout << "\n";
    }
}
