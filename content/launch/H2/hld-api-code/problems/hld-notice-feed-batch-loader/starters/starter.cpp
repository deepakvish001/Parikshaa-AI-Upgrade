#include <bits/stdc++.h>
using namespace std;

struct Row {
    string key, name;
};

// The rows of the keys the register knows, or nullopt when the whole call failed.
using Fetch = function<optional<vector<Row>>(const vector<string>& keys)>;

// answer is a name, nullopt for a key the register does not know, or FAILED.
using Reply = function<void(const optional<string>& answer)>;

// The answer for each key of a call that failed. No name has a space in it.
const string FAILED = "the call failed";

class Loader {
public:
    Loader(Fetch fetch, int limit) {
        // TODO: what does the loader keep between two ticks?
    }

    void ask(const string& key, Reply reply) {
    }

    void tick() {
    }
};

// ---- The program around your class. ----
// An ask of a notice. With a second key, its reply asks for that one.
void ask(Loader& loader, const string& notice, const string& key, const string& second) {
    loader.ask(key, [&loader, notice, second](const optional<string>& answer) {
        cout << notice << " " << (!answer ? "unknown" : *answer == FAILED ? "failed" : *answer) << "\n";
        if (!second.empty()) ask(loader, notice, second, "");
    });
}

int main() {
    int q, limit, made = 0, broken = 0;
    cin >> q >> limit;
    map<string, string> names;
    Loader loader([&](const vector<string>& keys) -> optional<vector<Row>> {
        cout << "call";
        for (const string& key : keys) cout << " " << key;
        cout << "\n";
        made++;
        if (made == broken) return nullopt;
        vector<Row> rows;
        for (const string& key : set<string>(keys.begin(), keys.end()))
            if (names.count(key)) rows.push_back({key, names[key]});
        return rows;
    }, limit);
    string line;
    getline(cin, line);
    for (int i = 1; i < q; i++) {
        getline(cin, line);
        istringstream words(line);
        string word, a, b, c;
        words >> word >> a >> b >> c;
        if (word == "set") names[a] = b;
        else if (word == "drop") names.erase(a);
        else if (word == "ask") ask(loader, a, b, c);
        else if (word == "fail") broken = stoi(a);
        else {
            made = 0;
            loader.tick();
            broken = 0;
        }
    }
}
