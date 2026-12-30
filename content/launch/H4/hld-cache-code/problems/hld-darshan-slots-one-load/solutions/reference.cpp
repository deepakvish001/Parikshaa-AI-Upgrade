#include <bits/stdc++.h>
using namespace std;

class SlotDesk {
    struct Load {
        string day;
        vector<string> callers;
    };

    struct Kept {
        int slots, end;
    };

    function<int(string)> start;
    int keep;
    unordered_map<int, Load> waiting;
    unordered_map<string, int> open;  // day: the load that new callers may join
    unordered_map<string, Kept> kept;

public:
    SlotDesk(function<int(string)> start, int keep) : start(start), keep(keep) {}

    optional<int> ask(int now, const string& caller, const string& day) {
        auto known = kept.find(day);
        if (known != kept.end() && now < known->second.end) return known->second.slots;
        if (!open.count(day)) {
            int load = start(day);
            open[day] = load;
            waiting[load] = {day, {}};
        }
        waiting[open[day]].callers.push_back(caller);
        return nullopt;
    }

    vector<string> loaded(int now, int load, optional<int> slots) {
        auto [day, callers] = waiting[load];
        waiting.erase(load);
        auto it = open.find(day);
        if (it != open.end() && it->second == load) {
            open.erase(it);
            if (slots) kept[day] = {*slots, now + keep};
        }
        return callers;
    }

    void booked(int, const string& day) {
        open.erase(day);
        kept.erase(day);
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
