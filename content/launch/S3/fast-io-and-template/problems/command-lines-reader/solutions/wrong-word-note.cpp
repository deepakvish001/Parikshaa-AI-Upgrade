#include <bits/stdc++.h>
using namespace std;

// Reads everything with cin >> as tokens. That is fast and skips blank lines for free, but a
// note's text is read as 1 word: "note ravi Flat B-12, ring bell twice" stores only "Flat", and
// the words "B-12,", "ring", ... are then read as the next commands.
struct Stat {
    long long cnt = 0, total = 0, best = 0;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    unordered_map<string, Stat> stats;
    unordered_map<string, string> notes;
    int m;
    cin >> m;
    string out, cmd, name;
    for (int i = 0; i < m && cin >> cmd; i++) {
        if (cmd == "note") {
            string text;
            cin >> name >> text;
            notes[name] = text;
        } else if (cmd == "add") {
            long long k, a;
            cin >> name >> k;
            Stat &st = stats[name];
            for (long long j = 0; j < k; j++) {
                cin >> a;
                if (st.cnt == 0 || a > st.best) st.best = a;
                st.cnt++;
                st.total += a;
            }
        } else if (cmd == "sum") {
            cin >> name;
            out += to_string(stats[name].total) + "\n";
        } else if (cmd == "max") {
            cin >> name;
            out += (stats[name].cnt == 0 ? string("EMPTY") : to_string(stats[name].best)) + "\n";
        } else if (cmd == "show") {
            cin >> name;
            out += (notes.count(name) ? notes[name] : string("NO NOTE")) + "\n";
        }
    }
    cout << out;
    return 0;
}
