#include <bits/stdc++.h>
using namespace std;

// What a promotion did. winner is empty when no server is up.
struct Promotion {
    optional<string> winner;
    vector<string> lost;
};

class Group {
    public:
        Group(const vector<string>& names) {
            // TODO: the logs, who is up, the primary and its term
        }

        bool write(const string& item) {
            return false;
        }

        vector<string> copy(const string& name, int n) {
            return {};
        }

        optional<Promotion> crash(const string& name) {
            return nullopt;
        }

        optional<Promotion> back(const string& name) {
            return nullopt;
        }

        vector<string> log() {
            return {};
        }
};

// ---- The program around your class. ----
string show(const vector<string>& items) {
    string line;
    for (const string& item : items) line += (line.empty() ? "" : " ") + item;
    return line.empty() ? "-" : line;
}

int main() {
    int q;
    cin >> q;
    cin.ignore();
    string line, name;
    getline(cin, line);
    stringstream words(line);
    vector<string> names;
    while (words >> name) names.push_back(name);
    Group group(names);
    set<string> up(names.begin(), names.end());
    optional<string> primary = names[0];
    for (int i = 1; i < q; i++) {
        string kind;
        cin >> kind;
        if (kind == "log") {
            cout << "log " << show(group.log()) << "\n";
            continue;
        }
        cin >> name;  // of a server, or the item of a write
        if (kind == "write") {
            cout << (group.write(name) ? "taken" : "refused") << "\n";
        } else if (kind == "copy") {
            int n;
            cin >> n;
            if (!primary || name == primary || !up.count(name)) cout << "skipped\n";
            else cout << name << " drops " << show(group.copy(name, n)) << "\n";
        } else {
            bool down = kind == "crash";
            if (down) up.erase(name);
            else up.insert(name);
            optional<Promotion> result = down ? group.crash(name) : group.back(name);
            cout << name << (down ? " down" : " up");
            if (result) {
                primary = result->winner;
                cout << ", primary " << primary.value_or("none") << ", lost " << show(result->lost);
            }
            cout << "\n";
        }
    }
}
