#include <bits/stdc++.h>
using namespace std;

class Watch {
    struct Room {
        int newest = 0;
        optional<int> fell;  // the second it went down, empty when it is not down
        set<int> heard;      // the sent times that count since then
    };

    int suspect, down, back;
    map<string, Room> rooms;

    // The room as it is now: it may have gone down since the last call.
    Room& settled(int now, const string& name) {
        Room& room = rooms.at(name);
        if (!room.fell && now - room.newest >= down) {
            room.fell = room.newest + down;
            room.heard.clear();
        }
        return room;
    }

public:
    Watch(const vector<string>& names, int suspect, int down, int back) : suspect(suspect), down(down), back(back) {
        for (const string& name : names) rooms[name] = Room();
    }

    void beat(int now, const string& name, int sent) {
        Room& room = settled(now, name);
        if (!room.fell) {
            room.newest = max(room.newest, sent);
            return;
        }
        if (sent <= *room.fell) return;
        room.heard.insert(sent);
        if ((int)room.heard.size() > back) room.heard.erase(room.heard.begin());
        int latest = *room.heard.rbegin();
        if ((int)room.heard.size() >= back && now - latest < suspect) {
            room.newest = latest;
            room.fell.reset();
        }
    }

    string state(int now, const string& name) {
        const Room& room = settled(now, name);
        if (room.fell) return "down";
        return now - room.newest >= suspect ? "suspected" : "up";
    }
};

// ---- The program around your class. ----
int main() {
    int q, suspect, down, back;
    cin >> q >> suspect >> down >> back >> ws;
    string line, name;
    getline(cin, line);
    istringstream words(line);
    vector<string> rooms;
    while (words >> name) rooms.push_back(name);
    Watch watch(rooms, suspect, down, back);
    for (int i = 2; i < q; i++) {
        string kind, room;
        int now, sent;
        cin >> kind >> now >> room;
        if (kind == "beat") {
            cin >> sent;
            watch.beat(now, room, sent);
        } else {
            cout << room << " " << watch.state(now, room) << "\n";
        }
    }
}
