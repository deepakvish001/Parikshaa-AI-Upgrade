#include <bits/stdc++.h>
using namespace std;

struct DoorState {
    virtual ~DoorState() = default;
    virtual string name() const = 0;
    virtual shared_ptr<DoorState> open() { return nullptr; }
    virtual shared_ptr<DoorState> close() { return nullptr; }
    virtual shared_ptr<DoorState> lock() { return nullptr; }
    virtual shared_ptr<DoorState> unlock() { return nullptr; }
};

class OpenState : public DoorState {
public:
    string name() const override { return ""; } // TODO: the name and the allowed actions
    shared_ptr<DoorState> close() override;
};

class LockedState : public DoorState {
public:
    string name() const override { return ""; }
    shared_ptr<DoorState> unlock() override;
};

class ClosedState : public DoorState {
public:
    string name() const override { return ""; }
};

// Written here, because ClosedState is known only now.
shared_ptr<DoorState> OpenState::close() { return nullptr; }
shared_ptr<DoorState> LockedState::unlock() { return nullptr; }

class Door {
public:
    explicit Door(shared_ptr<DoorState> start) {}
    bool open() { return false; }
    bool close() { return false; }
    bool lock() { return false; }
    bool unlock() { return false; }
    string state() const { return ""; }
};

// ---- The program around your classes. ----
class JammedState : public DoorState {
    int pulls;

public:
    explicit JammedState(int pulls) : pulls(pulls) {}
    string name() const override { return "jammed"; }
    shared_ptr<DoorState> open() override {
        if (--pulls == 0) return make_shared<OpenState>();
        return nullptr;
    }
};

shared_ptr<DoorState> startState(const string& kind) {
    if (kind == "open") return make_shared<OpenState>();
    if (kind == "closed") return make_shared<ClosedState>();
    return make_shared<LockedState>();
}

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Door>> doors;
    while (q--) {
        string name, who, kind;
        int pulls;
        cin >> name >> who;
        if (name == "door") { cin >> kind; doors[who] = make_shared<Door>(startState(kind)); continue; }
        if (name == "jammed") { cin >> pulls; doors[who] = make_shared<Door>(make_shared<JammedState>(pulls)); continue; }
        Door& door = *doors[who];
        if (name == "state") { cout << door.state() << "\n"; continue; }
        bool done = name == "open" ? door.open() : name == "close" ? door.close() : name == "lock" ? door.lock() : door.unlock();
        cout << (done ? "yes" : "no") << "\n";
    }
}
