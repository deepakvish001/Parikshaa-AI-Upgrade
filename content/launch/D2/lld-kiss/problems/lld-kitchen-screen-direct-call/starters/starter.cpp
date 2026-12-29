#include <bits/stdc++.h>
using namespace std;

struct Screen {
    virtual ~Screen() = default;
    virtual bool show(const string& text) = 0;
};

struct Event {
    string topic, text;
};

class EventBus {
    map<string, vector<function<void(const Event&)>>> listeners;
    deque<Event> waiting;
    bool busy = false;

public:
    void subscribe(const string& topic, function<void(const Event&)> listener) {
        listeners[topic].push_back(listener);
    }

    void publish(const Event& event) {
        waiting.push_back(event);
        if (busy) return;
        busy = true;
        while (!waiting.empty()) {
            Event next = waiting.front();
            waiting.pop_front();
            for (auto& listener : listeners[next.topic]) listener(next);
        }
        busy = false;
    }
};

class Kitchen {
    EventBus bus;
    map<int, string> dishes;
    int last = 0;

public:
    explicit Kitchen(shared_ptr<Screen> screen) {
        for (string topic : {"order.new", "order.ready", "order.cancel", "kitchen.clear"})
            bus.subscribe(topic, [screen](const Event& event) { screen->show(event.text); });
    }

    int order(const string& dish) {
        dishes[++last] = dish;
        bus.publish({"order.new", "new " + to_string(last) + " " + dish});
        return last;
    }

    string ready(int number) {
        if (!dishes.count(number)) return "none";
        string dish = dishes[number];
        dishes.erase(number);
        bus.publish({"order.ready", "ready " + to_string(number) + " " + dish});
        if (dishes.empty()) bus.publish({"kitchen.clear", "all clear"});
        return "served"; // TODO: the screen may answer false
    }

    string cancel(int number) {
        if (!dishes.count(number)) return "none";
        string dish = dishes[number];
        dishes.erase(number);
        bus.publish({"order.cancel", "cancel " + to_string(number) + " " + dish});
        if (dishes.empty()) bus.publish({"kitchen.clear", "all clear"});
        return "cancelled";
    }

    vector<int> openOrders() const {
        vector<int> numbers;
        for (const auto& entry : dishes) numbers.push_back(entry.first);
        return numbers;
    }
};

// ---- The program around your classes. ----
struct WallScreen : Screen {
    string name;
    bool watched = true;

    explicit WallScreen(const string& name) : name(name) {}
    bool show(const string& text) override {
        cout << "[" << name << "] " << text << "\n";
        return watched;
    }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<WallScreen>> screens;
    map<string, unique_ptr<Kitchen>> kitchens;
    while (q--) {
        string command, name, word;
        int number;
        cin >> command >> name;
        if (command == "kitchen") {
            screens[name] = make_shared<WallScreen>(name);
            kitchens[name] = make_unique<Kitchen>(screens[name]);
            continue;
        }
        Kitchen& kitchen = *kitchens[name];
        if (command == "look") {
            cin >> word;
            screens[name]->watched = word == "yes";
        } else if (command == "order") {
            cin >> word;
            int given = kitchen.order(word);
            cout << given << "\n";
        } else if (command == "open") {
            string list;
            for (int n : kitchen.openOrders()) list += (list.empty() ? "" : " ") + to_string(n);
            cout << (list.empty() ? "-" : list) << "\n";
        } else {
            cin >> number;
            string said = command == "ready" ? kitchen.ready(number) : kitchen.cancel(number);
            cout << said << "\n";
        }
    }
}
