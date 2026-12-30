#include <bits/stdc++.h>
using namespace std;

class Suggestions {
    // A count and the period in which it was right.
    struct Count {
        int number = 0, since = 0;

        // Halved once for each period since it was written down.
        int at(int today) const { return number >> min(31, today - since); }
    };

    int k, keep, period;
    unordered_map<string, string> phrase_of;
    unordered_map<string, set<string>> prefixes;  // phrase -> the beginnings of its spellings
    unordered_map<string, Count> counts;
    unordered_set<string> blocked;
    unordered_map<string, vector<string>> lists;

public:
    Suggestions(int k, int keep, int period, const map<string, vector<string>>& spellings) : k(k), keep(keep), period(period) {
        for (auto& [phrase, all] : spellings) {
            for (const string& s : all) {
                phrase_of[s] = phrase;
                for (size_t i = 1; i <= s.size(); i++) prefixes[phrase].insert(s.substr(0, i));
            }
        }
    }

    void searched(int now, const string& spelling) {
        int today = now / period;
        Count& count = counts[phrase_of[spelling]];
        count = {count.at(today) + 1, today};
    }

    void block(const string& phrase) { blocked.insert(phrase); }

    void unblock(const string& phrase) { blocked.erase(phrase); }

    void build(int now) {
        vector<pair<int, string>> ranked;  // the count below 0, so that the highest sorts first
        for (auto& [phrase, count] : counts) {
            int number = count.at(now / period);
            if (number > 0 && !blocked.count(phrase)) ranked.push_back({-number, phrase});
        }
        sort(ranked.begin(), ranked.end());
        lists.clear();
        for (auto& [number, phrase] : ranked) {
            for (const string& prefix : prefixes[phrase]) {
                vector<string>& best = lists[prefix];
                if ((int)best.size() < keep) best.push_back(phrase);
            }
        }
    }

    vector<string> suggest(const string& prefix) {
        vector<string> found;
        auto ready = lists.find(prefix);
        if (ready == lists.end()) return found;
        for (const string& phrase : ready->second)
            if ((int)found.size() < k && !blocked.count(phrase)) found.push_back(phrase);
        return found;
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
