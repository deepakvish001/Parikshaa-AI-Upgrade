#include <bits/stdc++.h>
using namespace std;

struct Disk {
    virtual ~Disk() = default;
    virtual void write(const string& line) = 0;
};

class PriceBook {
    shared_ptr<Disk> disk;
    unordered_map<string, int> prices;

public:
    explicit PriceBook(shared_ptr<Disk> disk) : disk(move(disk)) {}

    void set(const string& name, int price) {
        if (get(name) == price) return;
        prices[name] = price;
        disk->write("set " + name + " " + to_string(price));
    }

    int get(const string& name) const {
        auto it = prices.find(name);
        return it == prices.end() ? -1 : it->second;
    }

    bool remove(const string& name) {
        if (prices.erase(name) == 0) return false;
        disk->write("remove " + name);
        return true;
    }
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
