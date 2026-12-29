#include <bits/stdc++.h>
using namespace std;

struct Movable {
    virtual ~Movable() = default;
    virtual bool moveOn() = 0;
    virtual string place() const = 0;
};

class Parcel : public Movable {
    vector<string> route;
    size_t position = 0;
    bool label = false, closed = false;

public:
    explicit Parcel(const shared_ptr<vector<string>>& route) : route(*route) {}
    void stickLabel() { label = true; }
    bool close() { return closed = label; }
    void open() { closed = false; }
    bool moveOn() override {
        if (!closed || position + 1 == route.size()) return false;
        position++;
        if (place() == "customs") open();
        return true;
    }
    string place() const override { return route[position]; }
};

class Desk {
    vector<string> order;
    map<string, shared_ptr<Movable>> items;
    int count = 0;

public:
    bool take(const string& name, shared_ptr<Movable> item) {
        if (!items.emplace(name, move(item)).second) return false;
        order.push_back(name);
        return true;
    }
    bool send(const string& name) {
        auto found = items.find(name);
        if (found == items.end() || !found->second->moveOn()) return false;
        count++;
        return true;
    }
    vector<string> sendAll() {
        vector<string> names;
        for (const auto& name : order) if (send(name)) names.push_back(name);
        return names;
    }
    int moved() const { return count; }
    string where(const string& name) const {
        auto found = items.find(name);
        return found == items.end() ? "unknown" : found->second->place();
    }
};

// ---- The program around your classes. ----
class Envelope : public Movable {
    vector<string> route;
    size_t told = 0;

public:
    explicit Envelope(vector<string> route) : route(move(route)) {}
    bool moveOn() override {
        told++;
        return told % 2 == 0 && told / 2 < route.size();
    }
    string place() const override { return route[min(told / 2, route.size() - 1)]; }
};

int main() {
    string text;
    getline(cin, text);
    int q = stoi(text);
    Desk desk;
    map<string, shared_ptr<Parcel>> parcels;
    map<string, shared_ptr<vector<string>>> routes;
    auto word = [](bool answer) { cout << (answer ? "yes" : "no") << "\n"; };
    while (q--) {
        getline(cin, text);
        istringstream row(text);
        string name, id, part;
        row >> name >> id;
        auto places = make_shared<vector<string>>();
        while (row >> part) places->push_back(part);
        if (name == "parcel") {
            auto parcel = make_shared<Parcel>(places);
            bool taken = desk.take(id, parcel);
            if (taken) { parcels[id] = parcel; routes[id] = places; }
            word(taken);
        } else if (name == "envelope") word(desk.take(id, make_shared<Envelope>(*places)));
        else if (name == "extend") routes[id]->push_back((*places)[0]);
        else if (name == "stick") parcels[id]->stickLabel();
        else if (name == "open") parcels[id]->open();
        else if (name == "close") word(parcels[id]->close());
        else if (name == "send") word(desk.send(id));
        else if (name == "all") {
            string joined;
            for (const auto& n : desk.sendAll()) joined += (joined.empty() ? "" : " ") + n;
            cout << (joined.empty() ? "-" : joined) << "\n";
        } else if (name == "moved") cout << desk.moved() << "\n";
        else cout << desk.where(id) << "\n";
    }
}
