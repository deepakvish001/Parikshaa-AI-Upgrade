#include <bits/stdc++.h>
using namespace std;

enum class Speed { OFF, LOW, MEDIUM, HIGH };

class Fan {
    Speed now = Speed::OFF;

    void step(int by) { now = static_cast<Speed>(static_cast<int>(now) + by); }

public:
    Speed speed() const { return now; }
    bool next() {
        if (now == Speed::HIGH) return false;
        step(1);
        return true;
    }
    bool previous() {
        if (now == Speed::OFF || now == Speed::LOW) return false;
        step(-1);
        return true;
    }
    bool off() {
        if (now == Speed::OFF) return false;
        now = Speed::OFF;
        return true;
    }
};

// ---- The program around your class. ----
int main() {
    const vector<string> names = {"OFF", "LOW", "MEDIUM", "HIGH"};
    map<string, Fan> fans;
    int q;
    cin >> q;
    while (q--) {
        string command, word;
        cin >> command >> word;
        if (command == "new") fans[word] = Fan();
        else if (command == "count") {
            int found = 0;
            for (const auto& [room, fan] : fans) found += names[static_cast<int>(fan.speed())] == word;
            cout << found << "\n";
        } else if (command == "speed") cout << names[static_cast<int>(fans[word].speed())] << "\n";
        else {
            Fan& fan = fans[word];
            bool done = command == "next" ? fan.next() : command == "previous" ? fan.previous() : fan.off();
            cout << (done ? "yes" : "no") << "\n";
        }
    }
}
