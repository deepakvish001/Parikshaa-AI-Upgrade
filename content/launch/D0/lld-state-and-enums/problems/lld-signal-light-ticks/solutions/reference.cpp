#include <bits/stdc++.h>
using namespace std;

enum class Colour { RED, GREEN, YELLOW };

class Signal {
    map<Colour, int> hold;
    Colour now = Colour::RED;
    int ticksLeft;

public:
    Signal(int red, int green, int yellow)
        : hold{{Colour::RED, red}, {Colour::GREEN, green}, {Colour::YELLOW, yellow}}, ticksLeft(red) {}
    Colour colour() const { return now; }
    int left() const { return ticksLeft; }
    void tick() {
        ticksLeft--;
        if (ticksLeft == 0) jump(static_cast<Colour>((static_cast<int>(now) + 1) % 3));
    }
    void jump(Colour colour) {
        now = colour;
        ticksLeft = hold.at(colour);
    }
};

// ---- The program around your class. ----
int main() {
    const vector<string> names = {"RED", "GREEN", "YELLOW"};
    map<string, shared_ptr<Signal>> signals;
    int q;
    cin >> q;
    while (q--) {
        string command, name;
        cin >> command >> name;
        if (command == "new") {
            int red, green, yellow;
            cin >> red >> green >> yellow;
            signals[name] = make_shared<Signal>(red, green, yellow);
        } else if (command == "tick") {
            int times;
            cin >> times;
            while (times--) signals[name]->tick();
        } else if (command == "jump") {
            string word;
            cin >> word;
            signals[name]->jump(static_cast<Colour>(find(names.begin(), names.end(), word) - names.begin()));
        } else {
            cout << names[static_cast<int>(signals[name]->colour())] << " " << signals[name]->left() << "\n";
        }
    }
}
