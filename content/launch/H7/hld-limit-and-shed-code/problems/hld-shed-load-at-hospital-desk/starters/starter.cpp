#include <bits/stdc++.h>
using namespace std;

class Desk {
public:
    Desk(int size, int patience) {
        // TODO: the settings, and the queue
    }

    optional<string> add(int now, const string& name, int level) {
        return nullopt;
    }

    optional<string> take(int now) {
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
