#include <bits/stdc++.h>
using namespace std;

// What a tick returns: the pool's size, and the names handed out, in order.
struct Tick {
    int size;
    vector<string> names;
};

class LeafDesk {
public:
    LeafDesk(int step, int per, int low, int high, int rest) {
        // TODO: the settings, the pool and the photos
    }

    void add(int now, const string& name, int urgency) {
    }

    void done(int now, const string& name) {
    }

    void crash(int now, const string& name) {
    }

    Tick tick(int now) {
        return {0, {}};
    }
};

// ---- The program around your class. ----
int main() {
    int q, step, per, low, high, rest;
    cin >> q >> step >> per >> low >> high >> rest;
    LeafDesk desk(step, per, low, high, rest);
    vector<string> held;
    for (int i = 1; i < q; i++) {
        string kind;
        int now;
        cin >> kind >> now;
        if (kind == "add") {
            string name;
            int urgency;
            cin >> name >> urgency;
            desk.add(now, name, urgency);
        } else if (kind == "tick") {
            Tick tick = desk.tick(now);
            cout << tick.size;
            for (const string& name : tick.names) cout << " " << name;
            cout << (tick.names.empty() ? " -\n" : "\n");
            held.insert(held.end(), tick.names.begin(), tick.names.end());
        } else {
            size_t j;
            cin >> j;
            if (j > held.size()) continue;
            string name = held[j - 1];
            held.erase(held.begin() + (j - 1));
            if (kind == "done") desk.done(now, name);
            else desk.crash(now, name);
        }
    }
}
