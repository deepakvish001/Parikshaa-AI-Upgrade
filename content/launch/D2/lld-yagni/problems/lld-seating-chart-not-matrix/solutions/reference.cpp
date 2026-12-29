#include <bits/stdc++.h>
using namespace std;

class SeatingChart {
    int rows, places;
    unordered_map<string, pair<int, int>> spots;
    unordered_map<int, map<int, string>> taken;

public:
    SeatingChart(int rows, int places) : rows(rows), places(places) {}

    string seat(const string& name, int row, int place) {
        if (row > rows || place > places) return "outside";
        auto& people = taken[row];
        auto there = people.find(place);
        if (there != people.end() && there->second != name) return "taken";
        leave(name);
        spots[name] = {row, place};
        people[place] = name;
        return "ok";
    }

    string placeOf(const string& name) const {
        auto spot = spots.find(name);
        if (spot == spots.end()) return "none";
        return to_string(spot->second.first) + "-" + to_string(spot->second.second);
    }

    bool leave(const string& name) {
        auto spot = spots.find(name);
        if (spot == spots.end()) return false;
        taken[spot->second.first].erase(spot->second.second);
        spots.erase(spot);
        return true;
    }

    vector<string> row(int row) const {
        vector<string> names;
        auto people = taken.find(row);
        if (people != taken.end())
            for (const auto& entry : people->second) names.push_back(entry.second);
        return names;
    }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<SeatingChart>> halls;
    while (q--) {
        string command, id, name;
        int a, b;
        cin >> command >> id;
        if (command == "hall") { cin >> a >> b; halls[id] = make_shared<SeatingChart>(a, b); }
        else if (command == "seat") { cin >> name >> a >> b; cout << halls[id]->seat(name, a, b) << "\n"; }
        else if (command == "where") { cin >> name; cout << halls[id]->placeOf(name) << "\n"; }
        else if (command == "leave") { cin >> name; cout << (halls[id]->leave(name) ? "yes" : "no") << "\n"; }
        else {
            cin >> a;
            vector<string> names = halls[id]->row(a);
            for (size_t i = 0; i < names.size(); i++) cout << (i ? " " : "") << names[i];
            cout << (names.empty() ? "-\n" : "\n");
            names.clear();
        }
    }
}
