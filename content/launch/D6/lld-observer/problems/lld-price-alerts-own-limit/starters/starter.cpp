#include <bits/stdc++.h>
using namespace std;

struct PriceWatcher {
    virtual ~PriceWatcher() = default;
    virtual void priceChanged(const string& item, int price) = 0;
};

struct Outbox {
    virtual ~Outbox() = default;
    virtual void send(const string& name, const string& item, int price) = 0;
};

// The program keeps every watcher alive, so plain pointers are safe here.
class LimitAlert : public PriceWatcher {
public:
    LimitAlert(string name, int limit, Outbox& outbox) {} // TODO
    void priceChanged(const string& item, int price) override {}
};

class PriceBoard {
public:
    bool watch(const string& item, PriceWatcher* watcher) { return false; }
    bool unwatch(const string& item, PriceWatcher* watcher) { return false; }
    bool setPrice(const string& item, int price) { return false; }
};

// ---- The program around your classes. ----
struct Notes : Outbox {
    vector<string> sent;
    void send(const string& name, const string& item, int price) override {
        sent.push_back(name + ":" + item + ":" + to_string(price));
    }
};

class Echo : public PriceWatcher {
    string name;
    Outbox& outbox;

public:
    Echo(string name, Outbox& outbox) : name(move(name)), outbox(outbox) {}
    void priceChanged(const string& item, int price) override { outbox.send(name, item, price); }
};

int main() {
    int q;
    cin >> q;
    PriceBoard board;
    Notes notes;
    map<string, unique_ptr<PriceWatcher>> people;
    while (q--) {
        string command, first, item;
        int number;
        cin >> command >> first;
        if (command == "limit") { cin >> number; people[first] = make_unique<LimitAlert>(first, number, notes); }
        else if (command == "echo") people[first] = make_unique<Echo>(first, notes);
        else if (command == "watch") { cin >> item; cout << (board.watch(item, people[first].get()) ? "yes\n" : "no\n"); }
        else if (command == "unwatch") { cin >> item; cout << (board.unwatch(item, people[first].get()) ? "yes\n" : "no\n"); }
        else {
            cin >> number;
            notes.sent.clear();
            if (!board.setPrice(first, number)) notes.sent.insert(notes.sent.begin(), "same");
            if (notes.sent.empty()) cout << "-";
            for (size_t i = 0; i < notes.sent.size(); i++) cout << (i ? " " : "") << notes.sent[i];
            cout << "\n";
        }
    }
}
