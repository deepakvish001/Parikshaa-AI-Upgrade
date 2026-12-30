#include <bits/stdc++.h>
using namespace std;

// A room and its student; the name nullopt is a delete mark.
struct Entry {
    int room;
    optional<string> name;
};

using Run = vector<Entry>;

class RoomLevels {
public:
    // levels[0] is the run of level 1. The program prints from this list.
    vector<Run> levels;

    RoomLevels(int base, int grow) {
        // TODO
    }

    void flush(const Run& run) {
    }
};

// ---- The program around your class. ----
int main() {
    int q, base, grow;
    cin >> q >> base >> grow;
    cin.ignore();
    RoomLevels rooms(base, grow);
    for (int i = 1; i < q; i++) {
        string line, kind, word;
        getline(cin, line);
        istringstream words(line);
        words >> kind;
        if (kind == "flush") {
            Run run;
            while (words >> word) {
                size_t at = word.find('=');
                string name = word.substr(at + 1);
                run.push_back({stoi(word.substr(0, at)), name == "-" ? nullopt : optional<string>(name)});
            }
            rooms.flush(run);
        }
        size_t count = rooms.levels.size();
        while (count > 0 && rooms.levels[count - 1].empty()) count--;
        if (count == 0) {
            cout << "empty\n";
        } else if (kind == "flush") {
            for (size_t k = 0; k < count; k++) cout << (k > 0 ? " " : "") << rooms.levels[k].size();
            cout << "\n";
        } else {
            for (size_t k = 0; k < count; k++) {
                cout << k + 1 << ":";
                for (auto& [room, name] : rooms.levels[k]) cout << " " << room << "=" << name.value_or("-");
                cout << (rooms.levels[k].empty() ? " empty\n" : "\n");
            }
        }
    }
}
