#include <bits/stdc++.h>
using namespace std;

struct Event {
    string type, text;
};

struct Handler {
    virtual ~Handler() = default;
    virtual void handle(const Event& event) = 0;
};

class EventBus {
public:
    // TODO
    bool addType(const string& name, const string& parent) { return false; }
    int subscribe(const string& type, shared_ptr<Handler> handler) { return 0; }
    bool unsubscribe(int id) { return false; }
    int publish(const Event& event) { return 0; }
};

// ---- The program around your classes. ----
struct Logger : Handler {
    string name;
    explicit Logger(string name) : name(move(name)) {}
    void handle(const Event& e) override { cout << name << " " << e.type << " " << e.text << "\n"; }
};

struct Once : Logger {
    EventBus& bus;
    int id = 0;
    Once(string name, EventBus& bus) : Logger(move(name)), bus(bus) {}
    void handle(const Event& e) override {
        Logger::handle(e);
        bus.unsubscribe(id);
    }
};

int main() {
    int q;
    cin >> q;
    EventBus buses[2];
    EventBus* bus = &buses[0];
    map<string, shared_ptr<Logger>> loggers;
    while (q--) {
        string name, a, b;
        cin >> name >> a;
        if (name != "bus" && name != "off") cin >> b;
        if (name == "bus") bus = &buses[stoi(a) - 1];
        else if (name == "type") cout << (bus->addType(a, b) ? "ok" : "no") << "\n";
        else if (name == "on") {
            auto& logger = loggers[b];
            if (!logger) logger = make_shared<Logger>(b);
            cout << bus->subscribe(a, logger) << "\n";
        } else if (name == "once") {
            auto once = make_shared<Once>(b, *bus);
            once->id = bus->subscribe(a, once);
            cout << once->id << "\n";
        } else if (name == "off") cout << (bus->unsubscribe(stoi(a)) ? "ok" : "no") << "\n";
        else {
            int called = bus->publish(Event{a, b});
            cout << called << "\n";
        }
    }
}
