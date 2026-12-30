#include <bits/stdc++.h>
using namespace std;

class Desk {
    struct Request {
        int since;
        string name;
    };

    int size, patience;
    array<deque<Request>, 5> lines;  // one for each level, the most important first

    // In each line the oldest is in front, so the search stops at the first that still waits.
    void clear(int now) {
        for (auto& line : lines)
            while (!line.empty() && now - line.front().since > patience) line.pop_front();
    }

public:
    Desk(int size, int patience) : size(size), patience(patience) {}

    optional<string> add(int now, const string& name, int level) {
        clear(now);
        lines[level - 1].push_back({now, name});
        int held = 0;
        for (auto& line : lines) held += (int)line.size();
        if (held <= size) return nullopt;
        int last = 4;
        while (lines[last].empty()) last--;
        string dropped = lines[last].back().name;
        lines[last].pop_back();
        return dropped;
    }

    optional<string> take(int now) {
        clear(now);
        for (auto& line : lines) {
            if (line.empty()) continue;
            string next = line.front().name;
            line.pop_front();
            return next;
        }
        return nullopt;
    }
};

// ---- The program around your class. ----
int main() {
    int q, size, patience;
    cin >> q >> size >> patience;
    Desk desk(size, patience);
    for (int i = 1; i < q; i++) {
        string kind, name;
        int now, level;
        cin >> kind >> now;
        if (kind == "add") {
            cin >> name >> level;
            optional<string> dropped = desk.add(now, name, level);
            cout << (dropped ? "dropped " + *dropped : "kept all") << "\n";
        } else {
            optional<string> next = desk.take(now);
            cout << (next ? "doing " + *next : "idle") << "\n";
        }
    }
}
