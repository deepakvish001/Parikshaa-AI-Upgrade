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
    Disk& disk;
    unordered_map<string, int> total;
    unordered_map<int, vector<pair<string, int>>> waiting;

    // The text of a whole record, nullopt for a torn one.
    static optional<string> textOf(const string& record) {
        size_t colon = record.find(':');
        if (colon == string::npos) return nullopt;
        string text = record.substr(colon + 1);
        if (text.size() != stoul(record.substr(0, colon))) return nullopt;
        return text;
    }

    void play(const string& text) {
        istringstream words(text);
        string kind, name;
        int bill, amount;
        words >> kind >> bill;
        if (kind == "add") {
            words >> name >> amount;
            waiting[bill].push_back({name, amount});
            return;
        }
        for (auto& [who, sum] : waiting[bill]) total[who] += sum;
        waiting.erase(bill);
    }

    void write(const string& text) {
        disk.append(to_string(text.size()) + ":" + text);
        play(text);
    }

public:
    UdhaarBook(Disk& disk) : disk(disk) {
        int good = 0;
        for (const string& record : disk.read()) {
            optional<string> text = textOf(record);
            if (!text) break;
            play(*text);
            good++;
        }
        disk.cut(good);
    }

    void add(int bill, const string& name, int amount) {
        write("add " + to_string(bill) + " " + name + " " + to_string(amount));
    }

    void done(int bill) { write("done " + to_string(bill)); }

    int owes(const string& name) {
        auto it = total.find(name);
        return it == total.end() ? 0 : it->second;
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
