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

    RoomLevels(int base, int grow) : base(base), grow(grow) {}

    void flush(const Run& run) {
        Run coming = run;
        long long most = base;
        for (size_t at = 0;; at++, most *= grow) {
            if (at == levels.size()) levels.emplace_back();
            Run merged = merge(coming, at);
            if ((long long)merged.size() <= most) {
                levels[at] = move(merged);
                return;
            }
            levels[at].clear();
            coming = move(merged);
        }
    }

private:
    int base, grow;

    // May a level below this one hold the room?
    bool below(size_t at, int room) const {
        for (size_t k = at + 1; k < levels.size(); k++)
            if (!levels[k].empty() && levels[k].front().room <= room && room <= levels[k].back().room) return true;
        return false;
    }

    // The newer run and level at in one sorted run; a mark stays only while a level below may hold its room.
    Run merge(const Run& newer, size_t at) const {
        const Run& older = levels[at];
        Run out;
        size_t i = 0, j = 0;
        while (i < newer.size() || j < older.size()) {
            bool from_newer = j == older.size() || (i < newer.size() && newer[i].room <= older[j].room);
            const Entry& entry = from_newer ? newer[i++] : older[j++];
            if (from_newer && j < older.size() && older[j].room == entry.room) j++;
            if (entry.name || below(at, entry.room)) out.push_back(entry);
        }
        return out;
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
