#include <bits/stdc++.h>
using namespace std;

struct Part {
    virtual ~Part() = default;
    virtual string describe() const = 0;
    virtual void close() = 0;
};

class Request;
using Maker = function<shared_ptr<Part>(Request&)>;

class Request {
public:
    shared_ptr<Part> get(const string& name) { return nullptr; } // TODO
    void close() {}
};

class Container {
public:
    void put(const string& name, const string& lifetime, Maker maker) {}
    shared_ptr<Request> openRequest() { return make_shared<Request>(); }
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
