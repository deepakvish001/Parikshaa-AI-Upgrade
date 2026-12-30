#include <bits/stdc++.h>
using namespace std;

class Frontier {
public:
    Frontier(int gap, int deep, int limit, const map<string, string>& machine) {
        // TODO: the settings, the queues and the clocks
    }

    string add(const string& url, int priority, int depth) {
        return "queued";
    }

    optional<string> take(int now) {
        return nullopt;
    }

    void done(int now, const string& url, bool ok) {
    }
};

// ---- The program around your class. ----
int main() {
    int q, gap, deep, limit;
    cin >> q >> gap >> deep >> limit;
    map<string, string> machine;
    optional<Frontier> frontier;
    queue<string> out;  // the pages that are out, the longest first
    for (int i = 1; i < q; i++) {
        string word, name;
        cin >> word;
        if (word == "host") {
            cin >> name;
            cin >> machine[name];
            continue;
        }
        if (!frontier) frontier.emplace(gap, deep, limit, machine);
        if (word == "add") {
            int priority, depth;
            cin >> name >> priority >> depth;
            cout << frontier->add(name, priority, depth) << "\n";
            continue;
        }
        int now;
        cin >> now;
        if (word == "take") {
            optional<string> url = frontier->take(now);
            if (url) out.push(*url);
            cout << url.value_or("-") << "\n";
        } else if (!out.empty()) {
            frontier->done(now, out.front(), word == "ok");
            out.pop();
        }
    }
}
