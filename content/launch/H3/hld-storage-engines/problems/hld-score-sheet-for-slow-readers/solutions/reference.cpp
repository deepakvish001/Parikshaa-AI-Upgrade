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
    int number = 0;
    unordered_map<string, vector<Version>> versions;
    multiset<int> opened;  // for each open reader, the last save before he came

    // Keeps the newest version and those with an open reader before the next version.
    void clean(vector<Version>& own) {
        vector<Version> stay;
        for (size_t i = 0; i + 1 < own.size(); i++) {
            auto reader = opened.lower_bound(own[i].number);
            if (reader != opened.end() && *reader < own[i + 1].number) stay.push_back(own[i]);
        }
        stay.push_back(own.back());
        own = move(stay);
    }

public:
    void save(const vector<Change>& changes) {
        number++;
        for (auto& [player, score] : changes) {
            versions[player].push_back({number, score});
            clean(versions[player]);
        }
    }

    int open() {
        opened.insert(number);
        return number;
    }

    optional<int> read(int ticket, const string& player) {
        vector<Version> own = kept(player);
        for (auto v = own.rbegin(); v != own.rend(); ++v)
            if (v->number <= ticket) return v->score;
        return nullopt;
    }

    void close(int ticket) {
        opened.erase(opened.find(ticket));
        for (auto& [player, own] : versions) clean(own);
    }

    vector<Version> kept(const string& player) {
        auto it = versions.find(player);
        return it == versions.end() ? vector<Version>{} : it->second;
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
