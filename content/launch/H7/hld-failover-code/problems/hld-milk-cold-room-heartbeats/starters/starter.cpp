#include <bits/stdc++.h>
using namespace std;

class Watch {
public:
    Watch(const vector<string>& rooms, int suspect, int down, int back) {
        // TODO: the settings, and what you keep for each room
    }

    void beat(int now, const string& room, int sent) {
    }

    string state(int now, const string& room) {
        return "up";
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
