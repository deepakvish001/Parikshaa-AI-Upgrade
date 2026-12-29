#include <bits/stdc++.h>
using namespace std;

struct Lamp {
    virtual ~Lamp() = default;
    virtual void on() = 0;
    virtual void off() = 0;
};

struct Command {
    virtual ~Command() = default;
    virtual void run() = 0;
};

class TurnOn : public Command {
    shared_ptr<Lamp> lamp;

public:
    explicit TurnOn(shared_ptr<Lamp> lamp) : lamp(move(lamp)) {}
    void run() override { lamp->on(); }
};

class TurnOff : public Command {
    shared_ptr<Lamp> lamp;

public:
    explicit TurnOff(shared_ptr<Lamp> lamp) : lamp(move(lamp)) {}
    void run() override { lamp->off(); }
};

class Remote {
    int buttonCount;
    map<int, shared_ptr<Command>> buttons;

public:
    explicit Remote(int size) : buttonCount(size) {}
    bool program(int button, shared_ptr<Command> command) {
        if (button < 1 || button > buttonCount) return false;
        buttons[button] = move(command);
        return true;
    }
    bool press(int button) {
        auto found = buttons.find(button);
        if (found == buttons.end()) return false;
        found->second->run();
        return true;
    }
};

// ---- The program around your classes. ----
vector<string> diary;

struct DiaryLamp : Lamp {
    string name;
    explicit DiaryLamp(string name) : name(move(name)) {}
    void on() override { diary.push_back(name + "-on"); }
    void off() override { diary.push_back(name + "-off"); }
};

struct Louder : Command {
    static inline int volume = 10;
    int step;
    explicit Louder(int step) : step(step) {}
    void run() override {
        volume += step;
        diary.push_back("volume-" + to_string(volume));
    }
};

int main() {
    int q;
    cin >> q;
    map<string, Remote> remotes{{"a", Remote(5)}, {"b", Remote(2)}};
    while (q--) {
        string name, which, word;
        int button;
        cin >> name;
        if (name == "diary") {
            if (diary.empty()) cout << "-";
            for (size_t i = 0; i < diary.size(); i++) cout << (i ? " " : "") << diary[i];
            cout << "\n";
            diary.clear();
            continue;
        }
        cin >> which >> button;
        if (name != "press") cin >> word;
        Remote& remote = remotes.at(which);
        bool ok;
        if (name == "on") ok = remote.program(button, make_shared<TurnOn>(make_shared<DiaryLamp>(word)));
        else if (name == "off") ok = remote.program(button, make_shared<TurnOff>(make_shared<DiaryLamp>(word)));
        else if (name == "louder") ok = remote.program(button, make_shared<Louder>(stoi(word)));
        else ok = remote.press(button);
        cout << (ok ? "ok" : "no") << "\n";
    }
}
