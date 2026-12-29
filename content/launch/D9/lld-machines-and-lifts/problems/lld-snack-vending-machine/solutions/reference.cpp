#include <bits/stdc++.h>
using namespace std;

struct ChangeMaker {
    virtual ~ChangeMaker() = default;
    virtual vector<int> pick(int amount, map<int, int>& coins) const = 0;
};

class LargestFirst : public ChangeMaker {
public:
    vector<int> pick(int amount, map<int, int>& coins) const override {
        vector<int> picked;
        for (auto it = coins.rbegin(); it != coins.rend(); ++it) {
            int take = min(it->second, amount / it->first);
            picked.insert(picked.end(), take, it->first);
            amount -= it->first * take;
        }
        if (amount != 0) picked.clear();
        return picked;
    }
};

class SnackMachine {
    struct Slot {
        int price = 0, count = 0;
    };

    shared_ptr<ChangeMaker> changeMaker;
    map<string, Slot> slots;
    map<int, int> own;
    vector<int> inserted, tray;
    bool service = false;

    static bool isCoin(int v) { return v == 1 || v == 2 || v == 5 || v == 10 || v == 20; }

public:
    explicit SnackMachine(shared_ptr<ChangeMaker> maker) : changeMaker(move(maker)) {}

    bool openService() {
        if (service || !inserted.empty()) return false;
        return service = true;
    }

    bool closeService() {
        bool wasOpen = service;
        service = false;
        return wasOpen;
    }

    bool load(const string& slot, int price, int count) {
        if (!service) return false;
        Slot& s = slots[slot];
        s.price = price;
        s.count += count;
        return true;
    }

    bool addCoins(int value, int count) {
        if (!service || !isCoin(value)) return false;
        own[value] += count;
        return true;
    }

    bool insert(int value) {
        if (service || !isCoin(value)) return false;
        inserted.push_back(value);
        return true;
    }

    int credit() const { return accumulate(inserted.begin(), inserted.end(), 0); }

    string buy(const string& slot) {
        if (service) return "service";
        auto it = slots.find(slot);
        if (it == slots.end()) return "unknown";
        if (it->second.count == 0) return "sold_out";
        int change = credit() - it->second.price;
        if (change < 0) return "short";
        map<int, int> pool = own;
        for (int value : inserted) pool[value]++;
        vector<int> picked;
        if (change > 0) {
            map<int, int> toUse = pool;
            picked = changeMaker->pick(change, toUse);
            if (picked.empty()) return "no_change";
        }
        for (int value : picked) pool[value]--;
        own = pool;
        inserted.clear();
        tray.insert(tray.end(), picked.begin(), picked.end());
        it->second.count--;
        return "ok";
    }

    int cancel() {
        int back = credit();
        tray.insert(tray.end(), inserted.begin(), inserted.end());
        inserted.clear();
        return back;
    }

    vector<int> takeTray() {
        vector<int> coins;
        swap(coins, tray);
        return coins;
    }

    int cash() const {
        int sum = 0;
        for (const auto& [value, count] : own) sum += value * count;
        return sum;
    }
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
