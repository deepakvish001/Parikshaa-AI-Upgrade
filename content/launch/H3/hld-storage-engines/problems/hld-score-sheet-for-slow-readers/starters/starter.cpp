#include <bits/stdc++.h>
using namespace std;

struct Change {
    string player;
    int score;
};

struct Version {
    int number, score;
};

class ScoreSheet {
public:
    ScoreSheet() {
        // TODO: the versions of each player, and the open readers
    }

    void save(const vector<Change>& changes) {
    }

    int open() {
        return 0;
    }

    optional<int> read(int ticket, const string& player) {
        return nullopt;
    }

    void close(int ticket) {
    }

    vector<Version> kept(const string& player) {
        return {};
    }
};

// ---- The program around your class. ----
int main() {
    string line;
    getline(cin, line);
    ScoreSheet sheet;
    map<string, int> tickets;
    for (int q = stoi(line); q > 0; q--) {
        getline(cin, line);
        istringstream words(line);
        string kind, name, player;
        words >> kind;
        if (kind == "save") {
            vector<Change> changes;
            while (words >> name) {
                size_t at = name.find('=');
                changes.push_back({name.substr(0, at), stoi(name.substr(at + 1))});
            }
            sheet.save(changes);
            continue;
        }
        words >> name >> player;
        if (kind == "open") {
            tickets[name] = sheet.open();
        } else if (kind == "read") {
            optional<int> score = sheet.read(tickets[name], player);
            cout << (score ? to_string(*score) : "none") << "\n";
        } else if (kind == "close") {
            sheet.close(tickets[name]);
            tickets.erase(name);
        } else {
            vector<Version> versions = sheet.kept(name);
            cout << name;
            for (auto& [number, score] : versions) cout << " " << number << ":" << score;
            cout << (versions.empty() ? " -\n" : "\n");
        }
    }
}
