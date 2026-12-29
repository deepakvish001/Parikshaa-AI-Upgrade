#include <bits/stdc++.h>
using namespace std;

struct Screen {
    virtual ~Screen() = default;
    virtual bool show(const string& text) = 0;
};

class Kitchen {
    shared_ptr<Screen> screen;
    map<int, string> dishes;
    int last = 0;

    void close(int number) {
        dishes.erase(number);
        if (dishes.empty()) screen->show("all clear");
    }

public:
    explicit Kitchen(shared_ptr<Screen> screen) : screen(move(screen)) {}

    int order(const string& dish) {
        dishes[++last] = dish;
        screen->show("new " + to_string(last) + " " + dish);
        return last;
    }

    string ready(int number) {
        auto found = dishes.find(number);
        if (found == dishes.end()) return "none";
        if (!screen->show("ready " + to_string(number) + " " + found->second)) return "waiting";
        close(number);
        return "served";
    }

    string cancel(int number) {
        auto found = dishes.find(number);
        if (found == dishes.end()) return "none";
        screen->show("cancel " + to_string(number) + " " + found->second);
        close(number);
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
