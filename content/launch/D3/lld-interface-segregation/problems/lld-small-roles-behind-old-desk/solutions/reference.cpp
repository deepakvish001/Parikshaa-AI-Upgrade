#include <bits/stdc++.h>
using namespace std;

// The old wide interface.
struct OldDesk {
    virtual ~OldDesk() = default;
    virtual int stockOf(const string& item) = 0;
    virtual int addStock(const string& item, int n) = 0;
    virtual int sell(const string& item, int n) = 0;
    virtual bool exchange(const string& back, const string& out, int n) = 0;
    virtual int clear(const string& item) = 0;
};

struct Counter {
    virtual ~Counter() = default;
    virtual int count(const string& item) const = 0;
};

struct Receiver {
    virtual ~Receiver() = default;
    virtual bool receive(const string& item, int n) = 0;
};

struct Issuer {
    virtual ~Issuer() = default;
    virtual bool issue(const string& item, int n) = 0;
};

class DeskAdapter : public OldDesk {
    shared_ptr<Counter> counter;
    shared_ptr<Receiver> receiver;
    shared_ptr<Issuer> issuer;

public:
    DeskAdapter(shared_ptr<Counter> counter, shared_ptr<Receiver> receiver, shared_ptr<Issuer> issuer)
        : counter(move(counter)), receiver(move(receiver)), issuer(move(issuer)) {}
    int stockOf(const string& item) override { return counter->count(item); }
    int addStock(const string& item, int n) override { return receiver->receive(item, n) ? stockOf(item) : -1; }
    int sell(const string& item, int n) override { return issuer->issue(item, n) ? stockOf(item) : -1; }
    bool exchange(const string& back, const string& out, int n) override {
        return issuer->issue(out, n) && receiver->receive(back, n);
    }
    int clear(const string& item) override {
        int there = stockOf(item);
        if (there > 0) issuer->issue(item, there);
        return there;
    }
};

class RefillClerk {
    shared_ptr<Counter> counter;
    shared_ptr<Receiver> receiver;
    int least;

public:
    RefillClerk(shared_ptr<Counter> counter, shared_ptr<Receiver> receiver, int least)
        : counter(move(counter)), receiver(move(receiver)), least(least) {}
    int refill(const string& item) {
        int missing = least - counter->count(item);
        return missing > 0 && receiver->receive(item, missing) ? missing : 0;
    }
};

// ---- The program around your classes. ----
struct Shelf : Counter, Receiver, Issuer {
    int room;
    map<string, int> pieces;
    explicit Shelf(int room) : room(room) {}
    int count(const string& item) const override {
        auto it = pieces.find(item);
        return it == pieces.end() ? 0 : it->second;
    }
    bool receive(const string& item, int n) override {
        if (n > room) return false;
        room -= n;
        pieces[item] += n;
        return true;
    }
    bool issue(const string& item, int n) override {
        if (n > count(item)) return false;
        room += n;
        pieces[item] -= n;
        return true;
    }
};

struct OnlyCounts : Counter {
    shared_ptr<Shelf> shelf;
    explicit OnlyCounts(shared_ptr<Shelf> s) : shelf(move(s)) {}
    int count(const string& item) const override { return shelf->count(item); }
};

struct NotedReceiver : Receiver {
    shared_ptr<Shelf> shelf;
    string& diary;
    NotedReceiver(shared_ptr<Shelf> s, string& diary) : shelf(move(s)), diary(diary) {}
    bool receive(const string& item, int n) override {
        if (!shelf->receive(item, n)) return false;
        diary += " in:" + item + ":" + to_string(n);
        return true;
    }
};

struct NotedIssuer : Issuer {
    shared_ptr<Shelf> shelf;
    string& diary;
    NotedIssuer(shared_ptr<Shelf> s, string& diary) : shelf(move(s)), diary(diary) {}
    bool issue(const string& item, int n) override {
        if (!shelf->issue(item, n)) return false;
        diary += " out:" + item + ":" + to_string(n);
        return true;
    }
};

int main() {
    int q;
    cin >> q;
    string diary;
    shared_ptr<Shelf> shelf;
    shared_ptr<OldDesk> desk;
    shared_ptr<RefillClerk> clerk;
    while (q--) {
        string what, a, b;
        int n = 0;
        cin >> what;
        if (what == "shelf") {
            int room, least;
            cin >> room >> least;
            diary.clear();
            shelf = make_shared<Shelf>(room);
            auto counter = make_shared<OnlyCounts>(shelf);
            auto receiver = make_shared<NotedReceiver>(shelf, diary);
            desk = make_shared<DeskAdapter>(counter, receiver, make_shared<NotedIssuer>(shelf, diary));
            clerk = make_shared<RefillClerk>(counter, receiver, least);
            continue;
        }
        if (what == "diary") {
            cout << (diary.empty() ? "-" : diary.substr(1)) << "\n";
            diary.clear();
            continue;
        }
        cin >> a;
        if (what == "exchange") cin >> b;
        if (what == "add" || what == "sell" || what == "exchange" || what == "receive" || what == "issue") cin >> n;
        if (what == "stockof") cout << desk->stockOf(a);
        else if (what == "add") cout << desk->addStock(a, n);
        else if (what == "sell") cout << desk->sell(a, n);
        else if (what == "exchange") cout << (desk->exchange(a, b, n) ? "ok" : "no");
        else if (what == "clear") cout << desk->clear(a);
        else if (what == "count") cout << shelf->count(a);
        else if (what == "receive") cout << (shelf->receive(a, n) ? "ok" : "no");
        else if (what == "issue") cout << (shelf->issue(a, n) ? "ok" : "no");
        else cout << clerk->refill(a);
        cout << "\n";
    }
}
