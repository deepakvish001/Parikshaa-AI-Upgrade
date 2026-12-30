#include <bits/stdc++.h>
using namespace std;

struct Entry {
    string name;
    long long amount;
};

// One line of the book.
struct Line {
    string id;
    vector<Entry> entries;
};

struct Crash {};

class Disk {
    vector<Line> saved;

public:
    string plan;

    vector<Line> lines() const { return saved; }

    void append(const string& id, const vector<Entry>& entries) {
        string now = exchange(plan, "");
        if (now != "before") saved.push_back({id, entries});
        if (!now.empty()) throw Crash();
    }
};

class Ledger {
    Disk& disk;

public:
    explicit Ledger(Disk& disk) : disk(disk) {
        // TODO: what does a new ledger learn from the disk?
    }

    string transfer(const string& id, const string& giver, const string& taker, long long amount) {
        return "ok";
    }

    long long balance(const string& name) {
        return 0;
    }
};

// ---- The program around your class. ----
int main() {
    int q;
    cin >> q;
    Disk disk;
    optional<Ledger> ledger;
    ledger.emplace(disk);
    string plan;
    while (q-- > 0) {
        string kind, id, giver, taker;
        cin >> kind;
        if (kind == "crash") {
            cin >> plan;
        } else if (kind == "balance") {
            cin >> id;
            cout << id << " " << ledger->balance(id) << "\n";
        } else {
            long long amount;
            cin >> id >> giver >> taker >> amount;
            disk.plan = exchange(plan, "");
            try {
                cout << ledger->transfer(id, giver, taker, amount) + "\n";
            } catch (const Crash&) {
                cout << "crash\n";
                ledger.emplace(disk);
            }
            disk.plan = "";
        }
    }

    long long count = 0, sum = 0;
    for (const Line& line : disk.lines())
        for (const Entry& e : line.entries) count++, sum += e.amount;
    cout << "entries " << count << " sum " << sum << "\n";
}
