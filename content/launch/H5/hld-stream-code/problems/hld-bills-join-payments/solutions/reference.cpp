#include <bits/stdc++.h>
using namespace std;

class Matcher {
    struct Event {
        int time;
        string name;
    };
    using Place = pair<string, string>;  // kind and phone

    int before, after, late;
    int mark = INT_MIN;
    map<Place, list<Event>> kept;                               // each list in order of arrival
    multimap<int, pair<Place, list<Event>::iterator>> leaving;  // the last time that can use an event -> where it is

    void forget() {
        while (!leaving.empty() && leaving.begin()->first < mark) {
            auto [place, event] = leaving.begin()->second;
            leaving.erase(leaving.begin());
            kept[place].erase(event);
            if (kept[place].empty()) kept.erase(place);
        }
    }

public:
    Matcher(int before, int after, int late) : before(before), after(after), late(late) {}

    // The names of the partners, or nullopt for a refused event.
    optional<vector<string>> add(const string& kind, int time, const string& phone, const string& name) {
        if (time < mark) return nullopt;
        mark = max(mark, time - late);
        forget();
        bool bill = kind == "bill";
        int back = bill ? before : after, ahead = bill ? after : before;
        vector<Event> found;
        auto others = kept.find({bill ? "pay" : "bill", phone});
        if (others != kept.end())
            for (const Event& e : others->second)
                if (time - back <= e.time && e.time <= time + ahead) found.push_back(e);
        stable_sort(found.begin(), found.end(), [](const Event& a, const Event& b) { return a.time < b.time; });

        Place place{kind, phone};
        list<Event>& own = kept[place];
        leaving.insert({time + ahead, {place, own.insert(own.end(), {time, name})}});
        vector<string> partners;
        for (const Event& e : found) partners.push_back(e.name);
        return partners;
    }

    int held() {
        return leaving.size();
    }
};

// ---- The program around your class. ----
int main() {
    int q, before, after, late;
    cin >> q >> before >> after >> late;
    Matcher matcher(before, after, late);
    for (int i = 1; i < q; i++) {
        string kind, phone, name;
        int time;
        cin >> kind >> time >> phone >> name;
        optional<vector<string>> partners = matcher.add(kind, time, phone, name);
        if (!partners) {
            cout << name << " late\n";
            continue;
        }
        cout << name << " pairs";
        for (const string& p : *partners) cout << " " << p;
        cout << (partners->empty() ? " -" : "") << " held " << matcher.held() << "\n";
    }
}
