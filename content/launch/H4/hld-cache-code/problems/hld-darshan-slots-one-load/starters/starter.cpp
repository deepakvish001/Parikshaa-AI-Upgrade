#include <bits/stdc++.h>
using namespace std;

class SlotDesk {
public:
    SlotDesk(function<int(string)> start, int keep) {
        // TODO: start is a function, start(day) gives the load's number
    }

    optional<int> ask(int now, const string& caller, const string& day) {
        return nullopt;
    }

    vector<string> loaded(int now, int load, optional<int> slots) {
        return {};
    }

    void booked(int now, const string& day) {
    }
};

// ---- The program around your class. ----
int main() {
    int q, keep;
    cin >> q >> keep;
    vector<bool> replied(1);  // replied[n]: has load n a reply?
    auto start = [&](const string& day) {
        cout << "load " << replied.size() << " " << day << "\n";
        replied.push_back(false);
        return (int)replied.size() - 1;
    };

    SlotDesk desk(start, keep);
    for (int i = 1; i < q; i++) {
        string kind, caller, day;
        int now, load;
        cin >> kind >> now;
        if (kind == "ask") {
            cin >> caller >> day;
            optional<int> slots = desk.ask(now, caller, day);
            cout << caller << " " << (slots ? to_string(*slots) : "waits") << "\n";
        } else if (kind == "booked") {
            cin >> day;
            desk.booked(now, day);
        } else {
            optional<int> slots;
            cin >> load;
            if (kind == "answer") cin >> slots.emplace();
            if (load >= (int)replied.size() || replied[load]) continue;
            replied[load] = true;
            for (auto& name : desk.loaded(now, load, slots)) cout << name << " " << (slots ? to_string(*slots) : "sorry") << "\n";
        }
    }
}
