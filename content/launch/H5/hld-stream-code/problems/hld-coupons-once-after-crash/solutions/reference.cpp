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
        int offset = store.load("#offset");
        while (optional<Message> m = log.read(offset)) {
            offset++;
            string last = "#last " + m->desk;
            map<string, int> changes;
            if (m->number > store.load(last)) {
                changes = effect(*m);
                changes[last] = m->number;
            }
            changes["#offset"] = offset;
            store.save(changes);
        }
    }

private:
    // The new numbers after an order that is no repeat; nothing is saved here.
    map<string, int> effect(const Message& m) {
        if (m.kind == "add") return {{m.student, store.load(m.student) + m.n}};
        int have = store.load(m.giver);
        if (have < m.n) return {{"#refused", store.load("#refused") + 1}};
        return {{m.giver, have - m.n}, {m.taker, store.load(m.taker) + m.n}};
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
