#include <bits/stdc++.h>
using namespace std;

struct Part {
    virtual ~Part() = default;
    virtual string describe() const = 0;
    virtual void close() = 0;
};

class Request;
using Maker = function<shared_ptr<Part>(Request&)>;

struct Shelf {
    map<string, pair<string, Maker>> rules;
    map<string, shared_ptr<Part>> singles;
};

class Request {
    shared_ptr<Shelf> shelf;
    map<string, shared_ptr<Part>> own;
    vector<shared_ptr<Part>> toClose;
    bool open = true;

public:
    explicit Request(shared_ptr<Shelf> shelf) : shelf(move(shelf)) {}
    shared_ptr<Part> get(const string& name) {
        if (!open) return nullptr;
        const auto& [lifetime, maker] = shelf->rules.at(name);
        if (lifetime == "fresh") return maker(*this);
        bool single = lifetime == "single";
        auto& kept = single ? shelf->singles : own;
        if (!kept.count(name)) {
            auto part = maker(*this);
            kept[name] = part;
            if (!single) toClose.push_back(part);
        }
        return kept[name];
    }
    void close() {
        open = false;
        for (; !toClose.empty(); toClose.pop_back()) toClose.back()->close();
    }
};

class Container {
    shared_ptr<Shelf> shelf = make_shared<Shelf>();

public:
    void put(const string& name, const string& lifetime, Maker maker) { shelf->rules[name] = {lifetime, move(maker)}; }
    shared_ptr<Request> openRequest() { return make_shared<Request>(shelf); }
};

// ---- The program around your classes. ----
int made = 0;

string show(const shared_ptr<Part>& part) { return part ? part->describe() : "nothing"; }

struct Thing : Part {
    string name, text;
    Thing(const string& label, const vector<shared_ptr<Part>>& needs) : name(label + "#" + to_string(++made)) {
        text = name;
        for (size_t i = 0; i < needs.size(); i++) text += (i ? "," : "(") + show(needs[i]);
        if (!needs.empty()) text += ")";
    }
    string describe() const override { return text; }
    void close() override { cout << "close " << name << "\n"; }
};

int main() {
    int q, k;
    cin >> q;
    auto box = make_unique<Container>();
    map<string, shared_ptr<Request>> requests;
    while (q--) {
        string command, r, name, lifetime;
        cin >> command;
        if (command == "new") {
            requests.clear();
            box = make_unique<Container>();
        } else if (command == "put") {
            cin >> name >> lifetime >> k;
            vector<string> needs(k);
            for (auto& need : needs) cin >> need;
            box->put(name, lifetime, [name, needs](Request& request) {
                vector<shared_ptr<Part>> parts;
                for (const auto& need : needs) parts.push_back(request.get(need));
                return make_shared<Thing>(name, parts);
            });
        } else if (command == "open") { cin >> r; requests[r] = box->openRequest(); }
        else if (command == "get") { cin >> r >> name; cout << show(requests[r]->get(name)) << "\n"; }
        else { cin >> r; requests[r]->close(); cout << "done\n"; }
    }
}
