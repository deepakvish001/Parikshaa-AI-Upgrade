#include <bits/stdc++.h>
using namespace std;

struct Movable {
    virtual ~Movable() = default;
    virtual bool moveOn() = 0;
    virtual string place() const = 0;
};

class Parcel : public Movable {
public:
    shared_ptr<vector<string>> route;
    int position = 0;
    bool label = false, closed = false;
    explicit Parcel(shared_ptr<vector<string>> route) : route(move(route)) {}
    void stickLabel() { label = true; }
    bool close() { return closed = label; }
    void open() { closed = false; }
    bool moveOn() override { return false; } // TODO
    string place() const override { return (*route)[position]; }
};

class Desk {
    vector<pair<string, shared_ptr<Movable>>> items;
    int count = 0;

public:
    bool take(const string& name, shared_ptr<Movable> item) {
        for (auto& i : items) if (i.first == name) return false;
        items.push_back({name, move(item)});
        return true;
    }

    bool send(const string& name) {
        for (auto& i : items) {
            auto parcel = dynamic_pointer_cast<Parcel>(i.second);
            if (i.first != name || !parcel) continue;
            if (parcel->label && parcel->closed && parcel->position + 1 < (int)parcel->route->size()) {
                parcel->position++;
                count++;
                return true;
            }
        }
        return false;
    }

    vector<string> sendAll() {
        vector<string> names;
        for (auto& i : items) {
            auto parcel = dynamic_pointer_cast<Parcel>(i.second);
            if (!parcel) continue;
            if (parcel->label && parcel->closed && parcel->position + 1 < (int)parcel->route->size()) {
                parcel->position++;
                count++;
                names.push_back(i.first);
            }
        }
        return names;
    }

    int moved() const { return count; }
    string where(const string& name) const {
        for (auto& i : items) if (i.first == name) return i.second->place();
        return "unknown";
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
