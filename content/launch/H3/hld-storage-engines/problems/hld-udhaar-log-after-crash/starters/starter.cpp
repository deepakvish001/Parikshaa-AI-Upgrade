#include <bits/stdc++.h>
using namespace std;

class Disk {
    vector<string> records;
    bool fresh = false;

public:
    void append(const string& record) {
        records.push_back(record);
        fresh = true;
    }

    vector<string> read() const { return records; }

    void cut(size_t count) {
        if (count < records.size()) records.resize(count);
    }

    // The program calls this one.
    void powerCut(size_t keep) {
        if (fresh) records.back() = records.back().substr(0, keep);
        fresh = false;
    }
};

class UdhaarBook {
public:
    UdhaarBook(Disk& disk) {
        // TODO: read the disk, cut a torn record off, rebuild the memory
    }

    void add(int bill, const string& name, int amount) {
    }

    void done(int bill) {
    }

    int owes(const string& name) {
        return 0;
    }
};

// ---- The program around your class. ----
int main() {
    int q;
    cin >> q;
    Disk disk;
    auto book = make_unique<UdhaarBook>(disk);
    while (q-- > 0) {
        string kind, name;
        int number, amount;
        cin >> kind;
        if (kind == "add") {
            cin >> number >> name >> amount;
            book->add(number, name, amount);
        } else if (kind == "done") {
            cin >> number;
            book->done(number);
        } else if (kind == "owes") {
            cin >> name;
            cout << book->owes(name) << "\n";
        } else {
            cin >> number;
            disk.powerCut(number);
            book = make_unique<UdhaarBook>(disk);
            cout << "restart " << disk.read().size() << "\n";
        }
    }
}
