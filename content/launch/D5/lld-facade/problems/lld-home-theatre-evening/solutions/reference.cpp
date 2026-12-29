#include <bits/stdc++.h>
using namespace std;

class Lights {
    string hall;

public:
    int now = 100;
    explicit Lights(string hall) : hall(move(hall)) {}
    int level() const { return now; }
    void dim(int level) {
        now = level;
        cout << hall << " lights " << level << "\n";
    }
};

class Machine {
    string title;

public:
    bool running = false;
    Machine(const string& hall, const string& name) : title(hall + " " + name) {}
    bool isOn() const { return running; }
    void on() {
        running = true;
        cout << title << " on\n";
    }
    void off() {
        running = false;
        cout << title << " off\n";
    }
};

class Player {
    string hall;

public:
    explicit Player(string hall) : hall(move(hall)) {}
    void play(const string& film) { cout << hall << " play " << film << "\n"; }
    void stop() { cout << hall << " player stop\n"; }
};

class HomeTheatre {
    Lights& lights;
    vector<Machine*> machines;
    Player& player;
    vector<Machine*> switched;
    bool running = false;
    int oldLevel = 0;

public:
    HomeTheatre(Lights& lights, Machine& projector, Machine& sound, Player& player)
        : lights(lights), machines{&projector, &sound}, player(player) {}
    bool start(const string& film) {
        if (running) return false;
        running = true;
        oldLevel = lights.level();
        lights.dim(10);
        for (Machine* machine : machines) {
            if (!machine->isOn()) {
                machine->on();
                switched.push_back(machine);
            }
        }
        player.play(film);
        return true;
    }
    bool stop() {
        if (!running) return false;
        running = false;
        player.stop();
        for (; !switched.empty(); switched.pop_back()) {
            if (switched.back()->isOn()) switched.back()->off();
        }
        lights.dim(oldLevel);
        return true;
    }
};

// ---- The program around your classes. ----
struct Hall {
    Lights lights;
    Machine projector, sound;
    Player player;
    HomeTheatre theatre;
    explicit Hall(const string& name)
        : lights(name), projector(name, "projector"), sound(name, "sound"), player(name),
          theatre(lights, projector, sound, player) {}
};

int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<Hall>> halls;
    Hall* hall = nullptr;
    while (q--) {
        string command, word;
        cin >> command;
        if (command == "hall") {
            cin >> word;
            if (!halls.count(word)) halls[word] = make_unique<Hall>(word);
            hall = halls[word].get();
        } else if (command == "start") {
            cin >> word;
            bool ok = hall->theatre.start(word);
            cout << (ok ? "started\n" : "refused\n");
        } else if (command == "stop") {
            bool ok = hall->theatre.stop();
            cout << (ok ? "stopped\n" : "refused\n");
        } else if (command == "lights") {
            cin >> hall->lights.now;
        } else {
            Machine& machine = command == "projector" ? hall->projector : hall->sound;
            machine.running = !machine.running;
        }
    }
}
