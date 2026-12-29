#include <bits/stdc++.h>
using namespace std;

struct Walk {
    virtual ~Walk() = default;
    virtual int rank(const string& rack, int pieces) const = 0;
};

class Rack {
    int room;
    map<string, int> goods;

public:
    string name;
    Rack(const string& name, int room) : room(room), name(name) {}
    int free() const { return room; }
    int pieces(const string& item) const {
        auto it = goods.find(item);
        return it == goods.end() ? 0 : it->second;
    }
    void add(const string& item, int quantity) {
        goods[item] += quantity;
        room -= quantity;
    }
    void take(const string& item, int quantity) {
        if ((goods[item] -= quantity) == 0) goods.erase(item);
        room += quantity;
    }
    vector<string> rows() const {
        vector<string> rows;
        for (const auto& g : goods) rows.push_back(g.first + ":" + to_string(g.second));
        return rows;
    }
};

class Order {
    vector<string> names;
    map<string, int> promises, returns;
    bool done = false;

public:
    bool picked() const { return done; }
    void close() { done = true; }
    const vector<string>& items() const { return names; }
    int promised(const string& item) const {
        auto it = promises.find(item);
        return it == promises.end() ? 0 : it->second;
    }
    void promise(const string& item, int quantity) {
        if (!promises.count(item)) names.push_back(item);
        promises[item] += quantity;
    }
    bool mayReturn(const string& item, int quantity) { return returns[item] + quantity <= promised(item); }
    void addReturn(const string& item, int quantity) { returns[item] += quantity; }
};

class Warehouse {
    shared_ptr<Walk> walk;
    vector<Rack> racks;
    map<string, Order> orders;
    map<string, int> broken;

    bool isOpen(const string& order) const {
        auto it = orders.find(order);
        return it != orders.end() && !it->second.picked();
    }

public:
    explicit Warehouse(shared_ptr<Walk> walk) : walk(move(walk)) {}
    bool addRack(const string& rack, int room) {
        for (const auto& r : racks)
            if (r.name == rack) return false;
        racks.emplace_back(rack, room);
        return true;
    }
    vector<string> putAway(const string& item, int quantity) {
        vector<Rack*> way;
        int space = 0;
        for (auto& r : racks) {
            way.push_back(&r);
            space += r.free();
        }
        if (space < quantity) return {};
        stable_partition(way.begin(), way.end(), [&](Rack* r) { return r->pieces(item) > 0; });
        vector<string> rows;
        for (Rack* r : way) {
            int part = min(quantity, r->free());
            if (part == 0) continue;
            r->add(item, part);
            quantity -= part;
            rows.push_back(r->name + ":" + to_string(part));
        }
        return rows;
    }
    int available(const string& item) const {
        int left = 0;
        for (const auto& r : racks) left += r.pieces(item);
        for (const auto& o : orders)
            if (!o.second.picked()) left -= o.second.promised(item);
        return left;
    }
    bool reserve(const string& order, const string& item, int quantity) {
        if (available(item) < quantity || (orders.count(order) && !isOpen(order))) return false;
        orders[order].promise(item, quantity);
        return true;
    }
    vector<string> pick(const string& order) {
        if (!isOpen(order)) return {};
        Order& found = orders[order];
        vector<string> rows;
        for (const auto& item : found.items()) {
            vector<pair<int, Rack*>> way;
            for (auto& r : racks)
                if (r.pieces(item) > 0) way.push_back({walk->rank(r.name, r.pieces(item)), &r});
            stable_sort(way.begin(), way.end(), [](const auto& a, const auto& b) { return a.first < b.first; });
            int need = found.promised(item);
            for (auto& w : way) {
                int part = min(need, w.second->pieces(item));
                if (part == 0) break;
                w.second->take(item, part);
                need -= part;
                rows.push_back(w.second->name + ":" + item + ":" + to_string(part));
            }
        }
        found.close();
        return rows;
    }
    bool cancel(const string& order) {
        if (!isOpen(order)) return false;
        orders.erase(order);
        return true;
    }
    string takeBack(const string& order, const string& item, int quantity, bool good) {
        auto it = orders.find(order);
        if (it == orders.end() || !it->second.picked()) return "unknown";
        if (!it->second.mayReturn(item, quantity)) return "many";
        if (good && putAway(item, quantity).empty()) return "full";
        if (!good) broken[item] += quantity;
        it->second.addReturn(item, quantity);
        return "ok";
    }
    int damaged(const string& item) const {
        auto it = broken.find(item);
        return it == broken.end() ? 0 : it->second;
    }
    vector<string> show(const string& rack) const {
        for (const auto& r : racks)
            if (r.name == rack) return r.rows();
        return {};
    }
};

// ---- The program around your classes. ----
struct Nearest : Walk {
    map<string, int> steps;
    int rank(const string& rack, int) const override { return steps.at(rack); }
};

struct Fullest : Walk {
    int rank(const string&, int pieces) const override { return -pieces; }
};

struct Emptiest : Walk {
    int rank(const string&, int pieces) const override { return pieces; }
};

string say(bool b) { return b ? "yes" : "no"; }

string say(const vector<string>& rows) {
    string text;
    for (const auto& x : rows) text += (text.empty() ? "" : " ") + x;
    return text.empty() ? "-" : text;
}

int main() {
    int q;
    cin >> q;
    unique_ptr<Warehouse> house;
    shared_ptr<Nearest> nearest;
    while (q--) {
        string name, a, item, state;
        int n, far;
        cin >> name >> a;
        if (name == "house") {
            nearest = make_shared<Nearest>();
            shared_ptr<Walk> walk = nearest;
            if (a == "fullest") walk = make_shared<Fullest>();
            if (a == "emptiest") walk = make_shared<Emptiest>();
            house = make_unique<Warehouse>(walk);
            continue;
        }
        if (name == "rack") {
            cin >> n >> far;
            bool added = house->addRack(a, n);
            if (added) nearest->steps[a] = far;
            cout << say(added);
        }
        else if (name == "put") { cin >> n; cout << say(house->putAway(a, n)); }
        else if (name == "available") cout << house->available(a);
        else if (name == "damaged") cout << house->damaged(a);
        else if (name == "show") cout << say(house->show(a));
        else if (name == "reserve") { cin >> item >> n; cout << say(house->reserve(a, item, n)); }
        else if (name == "pick") cout << say(house->pick(a));
        else if (name == "cancel") cout << say(house->cancel(a));
        else { cin >> item >> n >> state; cout << house->takeBack(a, item, n, state == "good"); }
        cout << "\n";
    }
}
