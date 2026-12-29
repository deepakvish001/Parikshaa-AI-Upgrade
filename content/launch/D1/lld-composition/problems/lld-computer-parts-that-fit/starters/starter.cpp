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
public:
    Computer(const string& socket, int slots, long long supply) {} // TODO
    string socket() const { return ""; }
    int slots() const { return 0; }
    string add(shared_ptr<Part> part) { return ""; }
    bool remove(const string& name) { return false; }
    int countOf(const string& kind) const { return 0; }
    long long powerNeed() const { return 0; }
    vector<string> names() const { return {}; }
};

class Processor : public Part {
public:
    Processor(const string& name, long long watts, const string& socket) {}
    string name() const override { return ""; }
    string kind() const override { return "processor"; }
    long long watts() const override { return 0; }
    string refusal(const Computer& computer) const override { return ""; }
};

class Memory : public Part {
public:
    Memory(const string& name, long long watts) {}
    string name() const override { return ""; }
    string kind() const override { return "memory"; }
    long long watts() const override { return 0; }
    string refusal(const Computer& computer) const override { return ""; }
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
