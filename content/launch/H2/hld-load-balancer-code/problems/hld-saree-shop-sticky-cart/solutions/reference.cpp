#include <bits/stdc++.h>
using namespace std;

// ---- Given to you: call score(user, server). ----
long long score(const string& user, const string& server) {
    long long h = 0;
    for (char character : user + "/" + server) h = (h + character) * (h + character) % 1000003;
    return h;
}

class Sticky {
    set<string> servers;
    vector<string> users;  // in the order of the first visits
    unordered_map<string, optional<string>> home;

    // Whether the user belongs to this server rather than to the other one, if there is one.
    static bool wins(const string& user, const string& server, const optional<string>& other) {
        if (!other) return true;
        long long mine = score(user, server), its = score(user, *other);
        return mine > its || (mine == its && server < *other);
    }

    optional<string> best(const string& user) const {
        optional<string> best;
        for (const string& server : servers)
            if (wins(user, server, best)) best = server;
        return best;
    }

public:
    optional<string> visit(const string& user) {
        if (!home.count(user)) {
            users.push_back(user);
            home[user] = best(user);
        }
        return home[user];
    }

    vector<string> up(const string& server) {
        vector<string> moved;
        if (!servers.insert(server).second) return moved;
        for (const string& user : users) {
            if (!wins(user, server, home[user])) continue;
            home[user] = server;
            moved.push_back(user);
        }
        return moved;
    }

    vector<string> down(const string& server) {
        vector<string> moved;
        if (servers.erase(server) == 0) return moved;
        for (const string& user : users) {
            if (home[user] != server) continue;
            home[user] = best(user);
            moved.push_back(user);
        }
        return moved;
    }
};

// ---- The program around your class. ----
int main() {
    int q;
    cin >> q;
    Sticky sticky;
    while (q-- > 0) {
        string word, name;
        cin >> word >> name;
        if (word == "visit") {
            cout << sticky.visit(name).value_or("none") << "\n";
            continue;
        }
        vector<string> moved = word == "up" ? sticky.up(name) : sticky.down(name);
        cout << "moved";
        for (const string& user : moved) cout << " " << user;
        cout << (moved.empty() ? " nobody\n" : "\n");
    }
}
