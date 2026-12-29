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
    struct Entry {
        shared_ptr<Plugin> plugin;
        string state = "off";
    };
    map<string, Entry> plugins;
    vector<string> added, up;

    bool isUp(const string& name) const { return state(name) == "running"; }

    bool bringUp(const string& name, set<string>& tried) {
        if (!plugins.count(name) || isUp(name) || !tried.insert(name).second) return isUp(name);
        Entry& entry = plugins[name];
        entry.state = "blocked";
        bool ready = true;
        for (const string& need : entry.plugin->needs()) {
            if (!bringUp(need, tried)) ready = false;
        }
        if (ready) {
            bool good = entry.plugin->start();
            entry.state = good ? "running" : "failed";
            if (good) up.push_back(name);
        }
        return isUp(name);
    }

    vector<string> halt(const set<string>& going) {
        vector<string> order, stay;
        for (const string& name : up) (going.count(name) ? order : stay).push_back(name);
        reverse(order.begin(), order.end());
        for (const string& name : order) {
            plugins[name].plugin->stop();
            plugins[name].state = "off";
        }
        up = stay;
        return order;
    }

public:
    bool add(shared_ptr<Plugin> plugin) {
        string name = plugin->name();
        if (plugins.count(name)) return false;
        plugins[name].plugin = move(plugin);
        added.push_back(name);
        return true;
    }
    vector<string> startAll() {
        size_t before = up.size();
        set<string> tried;
        for (const string& name : added) bringUp(name, tried);
        return vector<string>(up.begin() + before, up.end());
    }
    vector<string> stop(const string& name) {
        set<string> going;
        if (isUp(name)) going.insert(name);
        for (const string& other : up) {
            for (const string& need : plugins[other].plugin->needs()) {
                if (going.count(need)) going.insert(other);
            }
        }
        return halt(going);
    }
    vector<string> stopAll() { return halt(set<string>(up.begin(), up.end())); }
    string state(const string& name) const {
        auto at = plugins.find(name);
        return at == plugins.end() ? "unknown" : at->second.state;
    }
    vector<string> running() const { return up; }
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
