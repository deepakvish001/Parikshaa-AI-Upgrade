#include <bits/stdc++.h>
using namespace std;

// Reads the lines correctly, but keeps every number of every name in a vector and answers each
// sum and max by walking the whole vector again: O(size of the list) per query. With 1.5 * 10^5
// numbers in 1 list and 10^5 queries on it, that is about 1.5 * 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    unordered_map<string, vector<long long>> lists;
    unordered_map<string, string> notes;
    string line, out;
    getline(cin, line);
    int m = stoi(line);
    int done = 0;
    while (done < m && getline(cin, line)) {
        if (line.find_first_not_of(' ') == string::npos) continue;
        done++;
        size_t sp = line.find(' ');
        string cmd = line.substr(0, sp);
        if (cmd == "note") {
            size_t sp2 = line.find(' ', sp + 1);
            notes[line.substr(sp + 1, sp2 - sp - 1)] = line.substr(sp2 + 1);
        } else if (cmd == "add") {
            size_t sp2 = line.find(' ', sp + 1);
            vector<long long> &v = lists[line.substr(sp + 1, sp2 - sp - 1)];
            const char *p = line.c_str() + sp2 + 1;
            long long k = strtoll(p, (char **)&p, 10);
            for (long long j = 0; j < k; j++) v.push_back(strtoll(p, (char **)&p, 10));
        } else if (cmd == "sum") {
            long long total = 0;
            for (long long a : lists[line.substr(sp + 1)]) total += a;
            out += to_string(total) + "\n";
        } else if (cmd == "max") {
            vector<long long> &v = lists[line.substr(sp + 1)];
            if (v.empty()) {
                out += "EMPTY\n";
            } else {
                long long best = v[0];
                for (long long a : v) best = max(best, a);
                out += to_string(best) + "\n";
            }
        } else {
            auto it = notes.find(line.substr(sp + 1));
            out += (it == notes.end() ? string("NO NOTE") : it->second) + "\n";
        }
    }
    cout << out;
    return 0;
}
