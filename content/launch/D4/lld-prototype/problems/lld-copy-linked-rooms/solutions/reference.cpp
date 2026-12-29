#include <bits/stdc++.h>
using namespace std;

struct Part {
    virtual ~Part() = default;
    virtual string label() const = 0;
    virtual void rename(const string& name) = 0;
    virtual vector<shared_ptr<Part>> links() const = 0;
    virtual void link(shared_ptr<Part> part) = 0;
    virtual shared_ptr<Part> blank() const = 0;
};

class Room : public Part {
    string name;
    vector<shared_ptr<Part>> doors;

public:
    explicit Room(const string& name) : name(name) {}
    string label() const override { return name; }
    void rename(const string& value) override { name = value; }
    vector<shared_ptr<Part>> links() const override { return doors; }
    void link(shared_ptr<Part> part) override { doors.push_back(move(part)); }
    shared_ptr<Part> blank() const override { return make_shared<Room>(name); }
};

class Copier {
    map<shared_ptr<Part>, shared_ptr<Part>> twins;  // old part -> its one copy
    vector<shared_ptr<Part>> todo;                  // old parts whose links are not copied yet

    shared_ptr<Part> twinOf(const shared_ptr<Part>& part) {
        shared_ptr<Part>& twin = twins[part];
        if (!twin) {
            twin = part->blank();
            todo.push_back(part);
        }
        return twin;
    }

public:
    shared_ptr<Part> copy(shared_ptr<Part> part) {
        shared_ptr<Part> first = twinOf(part);
        while (!todo.empty()) {
            shared_ptr<Part> old = todo.back();
            todo.pop_back();
            for (const auto& other : old->links()) twins[old]->link(twinOf(other));
        }
        return first;
    }
};

// ---- The program around your classes. ----
class Lift : public Part {
    string name;
    int seats;
    shared_ptr<Part> stop;

public:
    Lift(const string& name, int seats) : name(name), seats(seats) {}
    string label() const override { return name + "/" + to_string(seats); }
    void rename(const string& value) override { name = value; }
    vector<shared_ptr<Part>> links() const override {
        if (stop) return {stop};
        return {};
    }
    void link(shared_ptr<Part> part) override { stop = move(part); }
    shared_ptr<Part> blank() const override { return make_shared<Lift>(name, seats); }
};

void walk(const shared_ptr<Part>& start) {
    vector<shared_ptr<Part>> order = {start};
    map<shared_ptr<Part>, int> place = {{start, 1}};
    for (size_t i = 0; i < order.size(); i++) {
        auto to = order[i]->links();
        cout << (i ? " " : "") << order[i]->label() << (to.empty() ? ":-" : ":");
        for (size_t j = 0; j < to.size(); j++) {
            if (!place.count(to[j])) {
                order.push_back(to[j]);
                place[to[j]] = order.size();
            }
            cout << (j ? "," : "") << place[to[j]];
        }
    }
    cout << "\n";
}

int main() {
    int q;
    cin >> q;
    vector<Copier> copiers(3);
    vector<shared_ptr<Part>> parts;
    auto at = [&](int i) { return i <= (int)parts.size() ? parts[i - 1] : nullptr; };
    while (q--) {
        string command, name;
        int a, b;
        cin >> command;
        if (command == "room") { cin >> name; parts.push_back(make_shared<Room>(name)); }
        else if (command == "lift") { cin >> name >> a; parts.push_back(make_shared<Lift>(name, a)); }
        else if (command == "copier") { cin >> a; copiers[a] = Copier(); }
        else if (command == "walk") {
            cin >> a;
            if (at(a)) walk(at(a));
            else cout << "none\n";
        }
        else if (command == "rename") {
            cin >> a >> name;
            if (at(a)) at(a)->rename(name);
            else cout << "none\n";
        }
        else if (command == "link" || command == "same") {
            cin >> a >> b;
            if (!at(a) || !at(b)) cout << "none\n";
            else if (command == "link") at(a)->link(at(b));
            else cout << (at(a) == at(b) ? "yes" : "no") << "\n";
        }
        else {
            cin >> a >> b;
            shared_ptr<Part> one = at(command == "copy" ? b : a), found;
            if (one && command == "copy") found = copiers[a].copy(one);
            else if (one && b <= (int)one->links().size()) found = one->links()[b - 1];
            if (found) parts.push_back(found);
            else cout << "none\n";
        }
    }
}
