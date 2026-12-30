#include <bits/stdc++.h>
using namespace std;

// What the app shows of an order.
struct Status {
    string status, refund;
    vector<int> refused;
};

class Orders {
    inline static const vector<string> KINDS = {"placed", "accepted", "cooked", "picked", "delivered", "cancelled"};
    inline static const map<string, set<string>> BEFORE = {
        {"placed", {"none"}},
        {"accepted", {"placed"}},
        {"cooked", {"accepted"}},
        {"picked", {"cooked"}},
        {"delivered", {"picked"}},
        {"cancelled", {"placed", "accepted", "cooked"}},
    };

    // The last step, the time of each step that counts, the refused ids.
    struct Story {
        string last = "none";
        map<string, int> times;
        vector<int> refused;
    };

    int wait, limit;
    set<int> arrived;
    map<int, set<tuple<int, int, int>>> events;  // order -> (at, place of the kind, id), so sorted as the story

    // Goes through the events as they happened.
    Story story(int order) {
        Story s;
        for (auto [at, place, id] : events[order]) {
            const string& kind = KINDS[place];
            if (BEFORE.at(kind).count(s.last)) {
                s.last = kind;
                s.times[kind] = at;
            } else {
                s.refused.push_back(id);
            }
        }
        return s;
    }

    bool isClosed(int order, int now) {
        Story s = story(order);
        return (s.last == "delivered" || s.last == "cancelled") && now - s.times[s.last] >= wait;
    }

public:
    Orders(int wait, int limit) : wait(wait), limit(limit) {}

    string event(int now, int id, int order, const string& kind, int at) {
        if (!arrived.insert(id).second) return "repeat";
        if (isClosed(order, now)) return "closed";
        int place = find(KINDS.begin(), KINDS.end(), kind) - KINDS.begin();
        events[order].insert({at, place, id});
        return "taken";
    }

    Status status(int order) {
        Story s = story(order);
        string refund = "no";
        if (s.last == "cancelled") refund = "full";
        else if (s.last == "delivered" && s.times["delivered"] - s.times["cooked"] > limit) refund = "cold";
        return {s.last, refund, s.refused};
    }
};

// ---- The program around your class. ----
int main() {
    int q, wait, limit;
    cin >> q >> wait >> limit;
    Orders orders(wait, limit);
    for (int i = 1; i < q; i++) {
        string word, kind;
        int now, id, order, at;
        cin >> word;
        if (word == "event") {
            cin >> now >> id >> order >> kind >> at;
            cout << id << " " << orders.event(now, id, order, kind, at) << "\n";
            continue;
        }
        cin >> order;
        Status got = orders.status(order);
        cout << "order " << order << " " << got.status << " " << got.refund;
        if (got.refused.empty()) cout << " -";
        for (int refused : got.refused) cout << " " << refused;
        cout << "\n";
    }
}
