#include <bits/stdc++.h>
using namespace std;

struct PowerCut {};

// The one store of all desks.
class Store {
    int limit, calls = 0;
    string cut;
    deque<int> races;

    void count() {
        if (++calls <= 50) return;
        cout << "stopped: too many calls to the store\n";
        exit(0);
    }

public:
    int number = 0;

    explicit Store(int limit) : limit(limit) {}

    // What will happen in the next call of a desk.
    void plan(const string& kind, istream& more) {
        calls = 0;
        cut = "";
        races.clear();
        if (kind == "cut") more >> cut;
        if (kind == "race")
            for (int m; more >> m;) races.push_back(m);
    }

    int read() {
        count();
        return number;
    }

    bool swap(int old, int next) {
        count();
        if (!races.empty()) {
            number = min(limit, number + races.front());
            races.pop_front();
        }
        if (cut == "before") throw PowerCut();
        if (number != old) return false;
        number = next;
        if (cut == "after") throw PowerCut();
        return true;
    }
};

class TokenDesk {
public:
    TokenDesk(Store& store, int size, int limit) {
        // TODO: the settings, and what the desk has in hand
    }

    optional<int> next() {
        return nullopt;
    }
};

// ---- The program around your class. ----
int main() {
    int q, size, limit;
    cin >> q >> size >> limit;
    Store store(limit);
    map<string, TokenDesk> desks;
    string line;
    getline(cin, line);
    for (int i = 1; i < q; i++) {
        getline(cin, line);
        istringstream words(line);
        string kind, name;
        words >> kind >> name;
        if (kind == "crash") {
            desks.erase(name);
            continue;
        }
        TokenDesk& desk = desks.try_emplace(name, store, size, limit).first->second;
        store.plan(kind, words);
        try {
            optional<int> token = desk.next();
            cout << name << " " << (token ? to_string(*token) : "none") << "\n";
        } catch (const PowerCut&) {
            desks.erase(name);
            cout << name << " down\n";
        }
    }

    cout << "saved " << store.number << "\n";
}
