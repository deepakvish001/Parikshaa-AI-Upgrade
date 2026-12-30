#include <bits/stdc++.h>
using namespace std;

// The partition of a key: the sum of its character codes, modulo parts.
int place(const string& key, int parts) {
    return accumulate(key.begin(), key.end(), 0) % parts;
}

// Where a scan lies.
struct Spot {
    int partition, offset;
};

class Log {
    vector<vector<string>> rows;
    unordered_map<string, vector<int>> at, saved;  // group -> its position in each partition

public:
    Log(int parts) : rows(parts) {}

    Spot append(const string& key, const string& text) {
        int part = place(key, rows.size());
        rows[part].push_back(text);
        return {part, (int)rows[part].size() - 1};
    }

    void join(const string& group, const string& start) {
        vector<int>& first = at[group];
        for (auto& row : rows) first.push_back(start == "new" ? row.size() : 0);
        saved[group] = first;
    }

    vector<string> read(const string& group, int part, int limit) {
        vector<string>& row = rows[part];
        int begin = at[group][part];
        int end = min((int)row.size(), begin + limit);
        at[group][part] = end;
        return {row.begin() + begin, row.begin() + end};
    }

    void commit(const string& group) {
        saved[group] = at[group];
    }

    void restart(const string& group) {
        at[group] = saved[group];
    }

    int lag(const string& group) {
        int scans = 0;
        for (size_t part = 0; part < rows.size(); part++) scans += (int)rows[part].size() - saved[group][part];
        return scans;
    }
};

// ---- The program around your class. ----
int main() {
    int q, parts;
    cin >> q >> parts;
    Log log(parts);
    for (int i = 1; i < q; i++) {
        string call, name, word;
        cin >> call >> name;
        if (call == "add") {
            cin >> word;
            Spot spot = log.append(name, word);
            cout << spot.partition << " " << spot.offset << "\n";
        } else if (call == "join") {
            cin >> word;
            log.join(name, word);
        } else if (call == "read") {
            int part, limit;
            cin >> part >> limit;
            string line;
            for (const string& text : log.read(name, part, limit)) line += (line.empty() ? "" : " ") + text;
            cout << (line.empty() ? "-" : line) << "\n";
        } else if (call == "commit") {
            log.commit(name);
        } else if (call == "restart") {
            log.restart(name);
        } else {
            cout << log.lag(name) << "\n";
        }
    }
}
