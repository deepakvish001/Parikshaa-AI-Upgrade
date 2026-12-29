#include <bits/stdc++.h>
using namespace std;

struct Plugin {
    virtual ~Plugin() = default;
    virtual string name() const = 0;
    virtual vector<string> needs() const = 0;
    virtual bool start() = 0;
    virtual void stop() = 0;
};

class PluginHost {
public:
    // TODO
    bool add(shared_ptr<Plugin> plugin) { return false; }
    vector<string> startAll() { return {}; }
    vector<string> stop(const string& name) { return {}; }
    vector<string> stopAll() { return {}; }
    string state(const string& name) const { return ""; }
    vector<string> running() const { return {}; }
};

// ---- The program around your classes. ----
class Part : public Plugin {
    string name_;
    int fails;
    vector<string> needs_;

public:
    Part(string name, int fails, vector<string> needs) : name_(move(name)), fails(fails), needs_(move(needs)) {}
    string name() const override { return name_; }
    vector<string> needs() const override { return needs_; }
    bool start() override {
        bool good = --fails < 0;
        cout << (good ? "+" : "!") << name_ << "\n";
        return good;
    }

    void stop() override { cout << "-" << name_ << "\n"; }
};

void show(const vector<string>& names) {
    if (names.empty()) cout << "-";
    for (size_t i = 0; i < names.size(); i++) cout << (i ? " " : "") << names[i];
    cout << "\n";
}

int main() {
    int q;
    cin >> q;
    auto host = make_unique<PluginHost>();
    while (q--) {
        string cmd, name;
        cin >> cmd;
        if (cmd == "add" || cmd == "stop" || cmd == "state") cin >> name;
        if (cmd == "new") host = make_unique<PluginHost>();
        else if (cmd == "add") {
            int fails, k;
            cin >> fails >> k;
            vector<string> needs(k);
            for (string& need : needs) cin >> need;
            cout << (host->add(make_shared<Part>(name, fails, needs)) ? "ok" : "no") << "\n";
        } else if (cmd == "state") cout << host->state(name) << "\n";
        else if (cmd == "start") show(host->startAll());
        else if (cmd == "stop") show(host->stop(name));
        else if (cmd == "stopall") show(host->stopAll());
        else show(host->running());
    }
}
