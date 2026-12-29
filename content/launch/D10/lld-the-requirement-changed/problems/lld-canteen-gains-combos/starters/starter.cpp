#include <bits/stdc++.h>
using namespace std;

struct Deal {
    virtual ~Deal() = default;
    virtual string name() const = 0;
    virtual map<string, int> needs() const = 0;
    virtual int cost(int separate) const = 0;
};

class Combo : public Deal {
public:
    Combo(const string& name, const map<string, int>& needs, int price) {} // TODO: a deal with a fixed price
    string name() const override { return ""; }
    map<string, int> needs() const override { return {}; }
    int cost(int separate) const override { return 0; }
};

class Canteen {
public:
    map<string, int> prices;
    map<string, vector<pair<string, int>>> orders; // order -> items with plates
    map<string, int> closedTotals;
    map<string, vector<string>> closedReceipts;

    void setPrice(const string& item, int price) { prices[item] = price; }

    void addDeal(shared_ptr<Deal> deal) {} // new: not known to the canteen yet

    bool add(const string& order, const string& item, int count) {
        if (closedTotals.count(order) || !prices.count(item)) return false;
        for (auto& plate : orders[order]) {
            if (plate.first == item) {
                plate.second += count;
                return true;
            }
        }
        orders[order].push_back({item, count});
        return true;
    }

    bool remove(const string& order, const string& item, int count) {
        if (closedTotals.count(order) || !orders.count(order)) return false;
        auto& plates = orders[order];
        for (size_t i = 0; i < plates.size(); i++) {
            if (plates[i].first != item || plates[i].second < count) continue;
            plates[i].second -= count;
            if (plates[i].second == 0) plates.erase(plates.begin() + i);
            return true;
        }
        return false;
    }

    int total(const string& order) {
        if (closedTotals.count(order)) return closedTotals[order];
        if (!orders.count(order)) return 0;
        int amount = 0;
        for (auto& plate : orders[order]) amount += prices[plate.first] * plate.second;
        return amount;
    }

    vector<string> receipt(const string& order) {
        if (closedReceipts.count(order)) return closedReceipts[order];
        vector<string> lines;
        if (!orders.count(order)) return lines;
        for (auto& plate : orders[order]) {
            int amount = prices[plate.first] * plate.second;
            lines.push_back(plate.first + ":" + to_string(plate.second) + ":" + to_string(amount));
        }
        return lines;
    }

    bool close(const string& order) {
        if (closedTotals.count(order) || !orders.count(order)) return false;
        int amount = total(order);
        vector<string> lines = receipt(order);
        closedTotals[order] = amount;
        closedReceipts[order] = lines;
        return true;
    }
};

// ---- The program around your classes. ----
class PercentDeal : public Deal {
    string title;
    map<string, int> plates;
    int percent;

public:
    PercentDeal(const string& name, const map<string, int>& needs, int percent) : title(name), plates(needs), percent(percent) {}
    string name() const override { return title; }
    map<string, int> needs() const override { return plates; }
    int cost(int separate) const override { return separate - separate * percent / 100; }
};

int main() {
    int q;
    cin >> q;
    Canteen canteen;
    map<string, int> needs; // one map, used again for every deal
    while (q--) {
        string command, name, item;
        int number, k, count;
        cin >> command >> name;
        if (command == "price") {
            cin >> number;
            canteen.setPrice(name, number);
        } else if (command == "combo" || command == "percent") {
            cin >> number >> k;
            needs.clear();
            while (k--) {
                cin >> item >> count;
                needs[item] = count;
            }
            if (command == "combo") canteen.addDeal(make_shared<Combo>(name, needs, number));
            else canteen.addDeal(make_shared<PercentDeal>(name, needs, number));
        } else if (command == "add") {
            cin >> item >> count;
            cout << (canteen.add(name, item, count) ? "yes\n" : "no\n");
        } else if (command == "remove") {
            cin >> item >> count;
            cout << (canteen.remove(name, item, count) ? "yes\n" : "no\n");
        } else if (command == "close") {
            cout << (canteen.close(name) ? "yes\n" : "no\n");
        } else if (command == "total") {
            cout << canteen.total(name) << "\n";
        } else {
            string row;
            for (const string& line : canteen.receipt(name)) row += (row.empty() ? "" : " ") + line;
            cout << (row.empty() ? "-" : row) << "\n";
        }
    }
}
