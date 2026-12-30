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
    int parts;

public:
    Log(int parts) : parts(parts) {
        // TODO: the partitions, and what you keep for each group
    }

    Spot append(const string& key, const string& text) {
        return {place(key, parts), 0};
    }

    void join(const string& group, const string& start) {
    }

    vector<string> read(const string& group, int part, int limit) {
        return {};
    }

    void commit(const string& group) {
    }

    void restart(const string& group) {
    }

    int lag(const string& group) {
        return 0;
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
