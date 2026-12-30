#include <bits/stdc++.h>
using namespace std;

// What a promotion did. winner is empty when no server is up.
struct Promotion {
    optional<string> winner;
    vector<string> lost;
};

class Group {
    using Log = vector<pair<int, string>>;  // term and item of each write

    vector<string> names;
    map<string, Log> logs;
    set<string> up;
    optional<string> primary;
    int term = 1;
    Log last;  // the log of the last primary

    // How many writes the two logs share from the beginning.
    static int common(const Log& a, const Log& b) {
        return mismatch(a.begin(), a.end(), b.begin(), b.end()).first - a.begin();
    }

    static vector<string> items_from(int start, const Log& log) {
        vector<string> items;
        for (size_t i = start; i < log.size(); i++) items.push_back(log[i].second);
        return items;
    }

    // How advanced a log is: the term of its last write, then its length.
    static pair<int, size_t> rank(const Log& log) { return {log.empty() ? 0 : log.back().first, log.size()}; }

    Promotion promote() {
        primary.reset();
        for (const string& name : names)
            if (up.count(name) && (!primary || rank(logs[name]) > rank(logs[*primary]))) primary = name;
        if (!primary) return {};
        term++;
        return {primary, items_from(common(last, logs[*primary]), last)};
    }

public:
    Group(const vector<string>& names) : names(names), up(names.begin(), names.end()), primary(names[0]) {}

    bool write(const string& item) {
        if (!primary) return false;
        logs[*primary].push_back({term, item});
        return true;
    }

    vector<string> copy(const string& name, int n) {
        Log& mine = logs[name];
        const Log& full = logs[*primary];
        int same = common(mine, full);
        vector<string> dropped = items_from(same, mine);
        mine.assign(full.begin(), full.begin() + min(same + n, (int)full.size()));
        return dropped;
    }

    optional<Promotion> crash(const string& name) {
        up.erase(name);
        if (name != primary) return nullopt;
        last = logs[name];
        return promote();
    }

    optional<Promotion> back(const string& name) {
        up.insert(name);
        if (primary) return nullopt;
        return promote();
    }

    vector<string> log() {
        if (!primary) return {};
        return items_from(0, logs[*primary]);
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
