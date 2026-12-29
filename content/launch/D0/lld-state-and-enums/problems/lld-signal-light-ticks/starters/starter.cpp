#include <bits/stdc++.h>
using namespace std;

enum class Colour { RED, GREEN, YELLOW };

class Signal {
public:
    Signal(int red, int green, int yellow) {} // TODO
    Colour colour() const { return Colour::RED; }
    int left() const { return 0; }
    void tick() {}
    void jump(Colour colour) {}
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
