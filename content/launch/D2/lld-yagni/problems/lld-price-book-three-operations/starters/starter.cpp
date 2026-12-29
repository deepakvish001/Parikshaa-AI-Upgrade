#include <bits/stdc++.h>
using namespace std;

struct Disk {
    virtual ~Disk() = default;
    virtual void write(const string& line) = 0;
};

class PriceBook {
    // TODO: one line on the disk for each real change; keep only what is needed
    using Hook = function<void(const string&, const string&)>;
    shared_ptr<Disk> disk;
    map<string, int> prices;
    vector<string> queued;
    vector<Hook> hooks;

    void changed(const string& action, const string& name) {
        queued.push_back(name);
        disk->write("queue " + name);
        for (const auto& hook : hooks) hook(action, name);
    }

public:
    explicit PriceBook(shared_ptr<Disk> disk) : disk(move(disk)) {}

    void set(const string& name, int price) {
        prices[name] = price;
        disk->write("set " + name + " " + to_string(price));
        changed("set", name);
    }

    int get(const string& name) const {
        auto it = prices.find(name);
        return it == prices.end() ? -1 : it->second;
    }

    bool remove(const string& name) {
        bool known = prices.erase(name) > 0;
        disk->write("remove " + name);
        changed("remove", name);
        return known;
    }

    // Reads lines like "tea 10" from another program.
    void importLines(const vector<string>& lines) {
        for (const auto& line : lines) {
            size_t space = line.find(' ');
            set(line.substr(0, space), stoi(line.substr(space + 1)));
        }
    }

    // Copies everything that changed into another book.
    void sync(PriceBook& other) {
        for (const auto& name : queued) {
            if (prices.count(name)) other.set(name, prices[name]);
            else other.remove(name);
        }
        queued.clear();
    }

    // A hook is a function that hears about every change.
    void addHook(Hook hook) { hooks.push_back(move(hook)); }
};

// ---- The program around your classes. ----
struct LogDisk : Disk {
    string lines;
    void write(const string& line) override { lines += (lines.empty() ? "" : ", ") + line; }
};

int main() {
    int q;
    cin >> q;
    vector<shared_ptr<LogDisk>> disks = {make_shared<LogDisk>(), make_shared<LogDisk>()};
    vector<PriceBook> books = {PriceBook(disks[0]), PriceBook(disks[1])};
    int shop = 0;
    while (q--) {
        string command, name;
        cin >> command;
        if (command == "log") {
            cout << (disks[shop]->lines.empty() ? "-" : disks[shop]->lines) << "\n";
            disks[shop]->lines.clear();
            continue;
        }
        cin >> name;
        if (command == "shop") shop = name == "a" ? 0 : 1;
        else if (command == "set") { int price; cin >> price; books[shop].set(name, price); }
        else if (command == "get") cout << books[shop].get(name) << "\n";
        else cout << (books[shop].remove(name) ? "yes" : "no") << "\n";
    }
}
