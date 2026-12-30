#include <bits/stdc++.h>
using namespace std;

class Suggestions {
public:
    Suggestions(int k, int keep, int period, const map<string, vector<string>>& spellings) {
        // TODO: the settings, the counts, the lists
    }

    void searched(int now, const string& spelling) {
    }

    void block(const string& phrase) {
    }

    void unblock(const string& phrase) {
    }

    void build(int now) {
    }

    vector<string> suggest(const string& prefix) {
        return {};
    }
};

// ---- The program around your class. ----
int main() {
    int q, k, keep, period, m;
    cin >> q >> k >> keep >> period >> m >> ws;
    map<string, vector<string>> spellings;
    for (int i = 0; i < m; i++) {
        string line, word;
        getline(cin, line);
        stringstream words(line);
        vector<string> all;
        while (words >> word) all.push_back(word);
        spellings[all[0]] = all;
    }

    Suggestions app(k, keep, period, spellings);
    for (int i = 1 + m; i < q; i++) {
        string kind, word;
        int now;
        cin >> kind;
        if (kind == "search") {
            cin >> now >> word;
            app.searched(now, word);
        } else if (kind == "build") {
            cin >> now;
            app.build(now);
        } else {
            cin >> word;
            if (kind == "block") app.block(word);
            else if (kind == "unblock") app.unblock(word);
            else {
                string out;
                for (const string& phrase : app.suggest(word)) out += (out.empty() ? "" : " ") + phrase;
                cout << (out.empty() ? "none" : out) << "\n";
            }
        }
    }
}
