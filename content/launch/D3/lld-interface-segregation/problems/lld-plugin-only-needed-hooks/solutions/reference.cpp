#include <bits/stdc++.h>
using namespace std;

struct Log {
    void write(const string& line) { cout << line << "\n"; }
};

struct Plugin {
    virtual ~Plugin() = default;
    virtual string name() const = 0;
};

struct StartHook {
    virtual ~StartHook() = default;
    virtual void onStart() = 0;
};

struct SaveHook {
    virtual ~SaveHook() = default;
    virtual void onSave(const string& file) = 0;
};

struct StopHook {
    virtual ~StopHook() = default;
    virtual void onStop() = 0;
};

class Greeter : public Plugin, public StartHook {
    string myName;
    Log& log;

public:
    Greeter(string name, Log& log) : myName(move(name)), log(log) {}
    string name() const override { return myName; }
    void onStart() override { log.write(myName + " hello"); }
};

class SaveCounter : public Plugin, public SaveHook, public StopHook {
    string myName;
    Log& log;
    int saves = 0;

public:
    SaveCounter(string name, Log& log) : myName(move(name)), log(log) {}
    string name() const override { return myName; }
    void onSave(const string&) override { saves++; }
    void onStop() override {
        log.write(myName + " saved " + to_string(saves));
        saves = 0;
    }
};

class PluginHost {
    set<string> names;
    vector<shared_ptr<StartHook>> starts;
    vector<shared_ptr<SaveHook>> saves;
    vector<shared_ptr<StopHook>> stops;
    bool running = false;

public:
    bool add(shared_ptr<Plugin> plugin) {
        if (!names.insert(plugin->name()).second) return false;
        if (auto hook = dynamic_pointer_cast<SaveHook>(plugin)) saves.push_back(hook);
        if (auto hook = dynamic_pointer_cast<StopHook>(plugin)) stops.push_back(hook);
        if (auto hook = dynamic_pointer_cast<StartHook>(plugin)) {
            starts.push_back(hook);
            if (running) hook->onStart();
        }
        return true;
    }
    bool start() {
        if (running) return false;
        running = true;
        for (auto& hook : starts) hook->onStart();
        return true;
    }
    bool save(const string& file) {
        if (!running) return false;
        for (auto& hook : saves) hook->onSave(file);
        return true;
    }
    bool stop() {
        if (!running) return false;
        running = false;
        for (size_t i = stops.size(); i-- > 0;) stops[i]->onStop();
        return true;
    }
};

// ---- The program around your classes. ----
struct Door : Plugin, StartHook, StopHook {
    string mine;
    Log& log;
    Door(string name, Log& log) : mine(move(name)), log(log) {}
    string name() const override { return mine; }
    void onStart() override { log.write(mine + " opened"); }
    void onStop() override { log.write(mine + " closed"); }
};

struct Mirror : Plugin, SaveHook {
    string mine;
    Log& log;
    Mirror(string name, Log& log) : mine(move(name)), log(log) {}
    string name() const override { return mine; }
    void onSave(const string& file) override { log.write(mine + " copied " + file); }
};

string hooks(const shared_ptr<Plugin>& p) {
    string has;
    if (dynamic_pointer_cast<StartHook>(p)) has += " start";
    if (dynamic_pointer_cast<SaveHook>(p)) has += " save";
    if (dynamic_pointer_cast<StopHook>(p)) has += " stop";
    return has.empty() ? "-" : has.substr(1);
}

int main() {
    int q;
    cin >> q;
    Log log;
    PluginHost host;
    map<string, shared_ptr<Plugin>> known;
    while (q--) {
        string what, word;
        cin >> what;
        if (what == "start") log.write(host.start() ? "ok" : "no");
        else if (what == "stop") log.write(host.stop() ? "ok" : "no");
        else {
            cin >> word;
            if (what == "save") log.write(host.save(word) ? "ok" : "no");
            else if (what == "hooks") log.write(hooks(known[word]));
            else {
                shared_ptr<Plugin> p;
                if (what == "greeter") p = make_shared<Greeter>(word, log);
                else if (what == "counter") p = make_shared<SaveCounter>(word, log);
                else if (what == "door") p = make_shared<Door>(word, log);
                else p = make_shared<Mirror>(word, log);
                log.write(host.add(p) ? "added" : "taken");
                known.emplace(word, p);
            }
        }
    }
}
