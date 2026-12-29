#include <bits/stdc++.h>
using namespace std;

class Computer;

struct Part {
    virtual ~Part() = default;
    virtual string name() const = 0;
    virtual string kind() const = 0;
    virtual long long watts() const = 0;
    virtual string refusal(const Computer& computer) const = 0;
};

class Computer {
    string itsSocket;
    int itsSlots;
    long long supply;
    vector<shared_ptr<Part>> parts;

    vector<shared_ptr<Part>>::const_iterator find(const string& name) const {
        return find_if(parts.begin(), parts.end(), [&](const auto& p) { return p->name() == name; });
    }

public:
    Computer(const string& socket, int slots, long long supply) : itsSocket(socket), itsSlots(slots), supply(supply) {}
    string socket() const { return itsSocket; }
    int slots() const { return itsSlots; }
    string add(shared_ptr<Part> part) {
        if (find(part->name()) != parts.end()) return "twice";
        string problem = part->refusal(*this);
        if (!problem.empty()) return problem;
        if (powerNeed() + part->watts() > supply) return "power";
        parts.push_back(move(part));
        return "ok";
    }
    bool remove(const string& name) {
        auto part = find(name);
        if (part == parts.end()) return false;
        parts.erase(part);
        return true;
    }
    int countOf(const string& kind) const {
        int n = 0;
        for (const auto& p : parts) n += p->kind() == kind;
        return n;
    }
    long long powerNeed() const {
        long long sum = 0;
        for (const auto& p : parts) sum += p->watts();
        return sum;
    }
    vector<string> names() const {
        vector<string> all;
        for (const auto& p : parts) all.push_back(p->name());
        return all;
    }
};

class Processor : public Part {
    string itsName, socket;
    long long itsWatts;

public:
    Processor(const string& name, long long watts, const string& socket) : itsName(name), socket(socket), itsWatts(watts) {}
    string name() const override { return itsName; }
    string kind() const override { return "processor"; }
    long long watts() const override { return itsWatts; }
    string refusal(const Computer& computer) const override {
        if (computer.socket() != socket) return "socket";
        return computer.countOf("processor") >= 1 ? "full" : "";
    }
};

class Memory : public Part {
    string itsName;
    long long itsWatts;

public:
    Memory(const string& name, long long watts) : itsName(name), itsWatts(watts) {}
    string name() const override { return itsName; }
    string kind() const override { return "memory"; }
    long long watts() const override { return itsWatts; }
    string refusal(const Computer& computer) const override {
        return computer.countOf("memory") >= computer.slots() ? "full" : "";
    }
};

// ---- The program around your classes. ----
class Fan : public Part {
    string itsName;

public:
    long long now;
    Fan(const string& name, long long watts) : itsName(name), now(watts) {}
    string name() const override { return itsName; }
    string kind() const override { return "fan"; }
    long long watts() const override { return now; }
    string refusal(const Computer& computer) const override { return computer.countOf("processor") > 0 ? "" : "cold"; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Computer>> pcs;
    map<string, map<string, shared_ptr<Fan>>> fans;
    while (q--) {
        string name, c, word, socket;
        long long watts;
        cin >> name >> c;
        auto pc = pcs[c];
        if (name == "pc") {
            int slots;
            cin >> socket >> slots >> watts;
            pcs[c] = make_shared<Computer>(socket, slots, watts);
            fans[c].clear();
        } else if (name == "cpu") {
            cin >> word >> watts >> socket;
            cout << pc->add(make_shared<Processor>(word, watts, socket)) << "\n";
        } else if (name == "ram") {
            cin >> word >> watts;
            cout << pc->add(make_shared<Memory>(word, watts)) << "\n";
        } else if (name == "fan") {
            cin >> word >> watts;
            auto fan = make_shared<Fan>(word, watts);
            string answer = pc->add(fan);
            if (answer == "ok") fans[c][word] = fan;
            cout << answer << "\n";
        } else if (name == "speed") {
            cin >> word >> watts;
            if (fans[c].count(word)) fans[c][word]->now = watts;
        } else if (name == "remove") {
            cin >> word;
            cout << (pc->remove(word) ? "yes" : "no") << "\n";
        } else if (name == "need") {
            cout << pc->powerNeed() << "\n";
        } else if (name == "count") {
            cin >> word;
            cout << pc->countOf(word) << "\n";
        } else {
            string text;
            for (const string& x : pc->names()) text += (text.empty() ? "" : " ") + x;
            cout << (text.empty() ? "-" : text) << "\n";
        }
    }
}
