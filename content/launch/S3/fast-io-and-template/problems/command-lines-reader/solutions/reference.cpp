#include <bits/stdc++.h>
using namespace std;

// Read whole LINES with getline: a note's text has spaces, and only the line knows where it ends.
// A blank line (empty or only spaces) is skipped and is not a command. For each name we keep the
// count, the total (long long: up to 2 * 10^14) and the best, so sum and max are O(1).
struct Stat {
    long long cnt = 0, total = 0, best = 0;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    unordered_map<string, Stat> stats;
    unordered_map<string, string> notes;
    string line, out;
    getline(cin, line);                 // the first line holds only m
    int m = stoi(line);
    int done = 0;
    while (done < m && getline(cin, line)) {
        if (line.find_first_not_of(' ') == string::npos) {
            continue;                                                          // viz: skip
        }
        done++;
        size_t sp = line.find(' ');
        string cmd = line.substr(0, sp);
        if (cmd == "note") {
            size_t sp2 = line.find(' ', sp + 1);
            string name = line.substr(sp + 1, sp2 - sp - 1);
            notes[name] = line.substr(sp2 + 1);                                // viz: note
        } else if (cmd == "add") {
            size_t sp2 = line.find(' ', sp + 1);
            Stat &st = stats[line.substr(sp + 1, sp2 - sp - 1)];
            const char *p = line.c_str() + sp2 + 1;
            long long k = strtoll(p, (char **)&p, 10);
            for (long long j = 0; j < k; j++) {
                long long a = strtoll(p, (char **)&p, 10);
                if (st.cnt == 0 || a > st.best) st.best = a;
                st.cnt++;
                st.total += a;
            }
            long long total = st.total;                                        // viz: add
            (void)total;
        } else if (cmd == "sum") {
            auto it = stats.find(line.substr(sp + 1));
            out += to_string(it == stats.end() ? 0LL : it->second.total) + "\n";  // viz: sum
        } else if (cmd == "max") {
            auto it = stats.find(line.substr(sp + 1));
            bool empty = it == stats.end() || it->second.cnt == 0;
            out += (empty ? string("EMPTY") : to_string(it->second.best)) + "\n";  // viz: max
        } else {
            auto it = notes.find(line.substr(sp + 1));
            out += (it == notes.end() ? string("NO NOTE") : it->second) + "\n";   // viz: show
        }
    }
    cout << out;
    return 0;
}
