#include <bits/stdc++.h>
using namespace std;

struct Deal {
    virtual ~Deal() = default;
    virtual string name() const = 0;
    virtual map<string, int> needs() const = 0;
    virtual int cost(int separate) const = 0;
};

class Combo : public Deal {
    string title;
    map<string, int> plates;
    int price;

public:
    Combo(const string& name, const map<string, int>& needs, int price) : title(name), plates(needs), price(price) {}
    string name() const override { return title; }
    map<string, int> needs() const override { return plates; }
    int cost(int) const override { return price; }
};

class Canteen {
    struct Line {
        string name;
        int count, amount;
    };

    map<string, int> prices;
    vector<shared_ptr<Deal>> deals;
    map<string, vector<pair<string, int>>> orders; // order -> items with plates
    map<string, vector<Line>> closed;              // order -> its lines, fixed

    static int* find(vector<pair<string, int>>& plates, const string& item) {
        for (auto& plate : plates)
            if (plate.first == item) return &plate.second;
        return nullptr;
    }

    vector<Line> linesOf(const string& order) const {
        auto done = closed.find(order);
        if (done != closed.end()) return done->second;
        vector<Line> lines;
        auto open = orders.find(order);
        if (open == orders.end()) return lines;
        auto left = open->second;
        for (const auto& deal : deals) {
            auto needs = deal->needs();
            int times = INT_MAX;
            for (const auto& [item, n] : needs) {
                int* have = find(left, item);
                times = min(times, have ? *have / n : 0);
            }
            if (times == 0) continue;
            int separate = 0;
            for (const auto& [item, n] : needs) separate += prices.at(item) * n;
            int cost = deal->cost(separate);
            if (cost >= separate) continue;
            for (const auto& [item, n] : needs) *find(left, item) -= times * n;
            lines.push_back({deal->name(), times, times * cost});
        }
        for (const auto& [item, count] : left)
            if (count > 0) lines.push_back({item, count, count * prices.at(item)});
        return lines;
    }

public:
    void setPrice(const string& item, int price) { prices[item] = price; }

    void addDeal(shared_ptr<Deal> deal) { deals.push_back(move(deal)); }

    bool add(const string& order, const string& item, int count) {
        if (closed.count(order) || !prices.count(item)) return false;
        auto& plates = orders[order];
        if (int* have = find(plates, item)) *have += count;
        else plates.push_back({item, count});
        return true;
    }

    bool remove(const string& order, const string& item, int count) {
        if (closed.count(order) || !orders.count(order)) return false;
        auto& plates = orders[order];
        int* have = find(plates, item);
        if (!have || *have < count) return false;
        *have -= count;
        plates.erase(remove_if(plates.begin(), plates.end(), [](const auto& p) { return p.second == 0; }), plates.end());
        return true;
    }

    int total(const string& order) const {
        int sum = 0;
        for (const Line& line : linesOf(order)) sum += line.amount;
        return sum;
    }

    vector<string> receipt(const string& order) const {
        vector<string> out;
        for (const Line& line : linesOf(order))
            out.push_back(line.name + ":" + to_string(line.count) + ":" + to_string(line.amount));
        return out;
    }

    bool close(const string& order) {
        if (closed.count(order) || !orders.count(order)) return false;
        closed[order] = linesOf(order);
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
