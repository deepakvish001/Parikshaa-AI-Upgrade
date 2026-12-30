#include <bits/stdc++.h>
using namespace std;

// A message of the log. An "add" has a student, a "give" has a giver and a taker; the others are empty.
struct Message {
    string desk;
    int number;
    string kind, student, giver, taker;
    int n;
};

// ---- The log, the store and the crashes. ----
struct Crash {};

struct Log {
    vector<Message> messages;
    set<string> crashes;
    int reads = 0;

    // The message at this offset, or nullopt after the last one.
    optional<Message> read(int offset) {
        reads++;
        if (crashes.count("r" + to_string(reads))) throw Crash{};
        if (offset >= (int)messages.size()) return nullopt;
        return messages[offset];
    }
};

struct Store {
    map<string, int> numbers;
    set<string> crashes;
    int saves = 0;

    int load(const string& name) {
        auto found = numbers.find(name);
        return found == numbers.end() ? 0 : found->second;
    }

    void save(const map<string, int>& changes) {
        if (changes.size() > 4) {
            cout << "save too large\n";
            exit(0);
        }
        saves++;
        if (crashes.count("b" + to_string(saves))) throw Crash{};
        for (auto& [name, number] : changes) numbers[name] = number;
        if (crashes.count("a" + to_string(saves))) throw Crash{};
    }
};

// ---- Your class. ----
class Worker {
    Log& log;
    Store& store;

public:
    Worker(Log& log, Store& store) : log(log), store(store) {}

    void run() {
        // TODO: go on where the last worker stopped, up to the end of the log
    }
};

// ---- The program around your class. ----
int main() {
    int q;
    cin >> q;
    Log log;
    Store store;
    string line;
    getline(cin, line);
    while (q-- > 0) {
        getline(cin, line);
        istringstream in(line);
        string word;
        in >> word;
        if (word == "msg") {
            Message m;
            in >> m.desk >> m.number >> m.kind;
            if (m.kind == "add") in >> m.student >> m.n;
            else in >> m.giver >> m.taker >> m.n;
            log.messages.push_back(m);
        } else if (word == "work") {
            set<string> crashes;
            while (in >> word) crashes.insert(word);
            log.crashes = store.crashes = crashes;
            log.reads = store.saves = 0;
            for (bool ended = false; !ended;) {
                try {
                    Worker(log, store).run();
                    ended = true;
                } catch (const Crash&) {
                    // the next worker goes on
                }
            }
        } else {
            for (auto& [name, have] : store.numbers)
                if (name[0] != '#' && have != 0) cout << name << " " << have << " ";
            cout << "refused " << store.load("#refused") << "\n";
        }
    }
}
