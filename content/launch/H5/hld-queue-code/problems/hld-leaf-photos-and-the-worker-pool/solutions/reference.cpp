#include <bits/stdc++.h>
using namespace std;

// What a tick returns: the pool's size, and the names handed out, in order.
struct Tick {
    int size;
    vector<string> names;
};

class LeafDesk {
    struct Photo {
        int urgency, arrival, number;
    };

    int step, per, low, high, rest;
    int size, grown = 0, number = 0;
    unordered_map<string, Photo> waiting, held;  // held: photos with a worker

public:
    LeafDesk(int step, int per, int low, int high, int rest)
        : step(step), per(per), low(low), high(high), rest(rest), size(low) {}

    void add(int now, const string& name, int urgency) {
        waiting[name] = {urgency, now, ++number};
    }

    void done(int now, const string& name) {
        held.erase(name);
    }

    void crash(int now, const string& name) {
        size--;
        waiting.insert(held.extract(name));
    }

    Tick tick(int now) {
        int want = clamp(((int)waiting.size() + per - 1) / per, low, high);
        if (want > size) {
            size = want;
            grown = now;
        }

        auto rank = [&](const Photo& p) { return pair(p.urgency + (now - p.arrival) / step, -p.number); };
        vector<string> names;
        while (!waiting.empty() && (int)held.size() < size) {
            auto best = max_element(waiting.begin(), waiting.end(),
                                    [&](auto& a, auto& b) { return rank(a.second) < rank(b.second); });
            names.push_back(best->first);
            held.insert(waiting.extract(best));
        }

        if (size > want && now - grown >= rest) size = max(want, (int)held.size());
        return {size, names};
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
