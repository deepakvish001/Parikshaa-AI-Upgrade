#include <bits/stdc++.h>
using namespace std;

struct Till {
    virtual ~Till() = default;
    virtual long long charge(const string& person, int count) = 0;
};

class BookingDesk {
    struct Request {
        mutex m;
        string person;
        int count = 0;
        long long receipt = 0;  // 0: no booking yet
    };
    mutex m;  // guards the table and the free places, never held while paying
    map<string, shared_ptr<Request>> requests;
    long long places;
    Till& till;

    shared_ptr<Request> entry(const string& key) {
        lock_guard<mutex> lock(m);
        auto& slot = requests[key];
        if (!slot) slot = make_shared<Request>();
        return slot;
    }
    bool reserve(int count) {
        lock_guard<mutex> lock(m);
        if (count > places) return false;
        places -= count;
        return true;
    }
    void giveBack(int count) {
        lock_guard<mutex> lock(m);
        places += count;
    }

public:
    BookingDesk(long long places, Till& till) : places(places), till(till) {}
    long long left() {
        lock_guard<mutex> lock(m);
        return places;
    }
    long long book(const string& key, const string& person, int count) {
        shared_ptr<Request> r = entry(key);
        lock_guard<mutex> one(r->m);
        if (r->receipt < 0) return 0;
        if (r->receipt > 0) return r->person == person && r->count == count ? r->receipt : -1;
        if (!reserve(count)) return 0;
        long long number = till.charge(person, count);
        if (number == 0) {
            giveBack(count);
            r->receipt = -1;
            return 0;
        }
        r->person = person;
        r->count = count;
        r->receipt = number;
        return number;
    }
};

// ---- The program around your classes. ----
// Ends a stuck run by itself.
class Watchdog {
    mutex m;
    condition_variable cv;
    bool done = false;
    thread t;

public:
    Watchdog() {
        t = thread([this] {
            unique_lock<mutex> l(m);
            if (cv.wait_for(l, chrono::milliseconds(1500), [this] { return done; })) return;
            fputs("STUCK\n", stdout);
            fflush(stdout);
            _Exit(0);
        });
    }
    ~Watchdog() {
        {
            lock_guard<mutex> l(m);
            done = true;
        }
        cv.notify_all();
        t.join();
    }
};

// Here threads wait a moment for each other, so that two at the same time really happens.
class Gate {
    mutex m;
    condition_variable cv;
    int need = 0, came = 0, ms = 0;
    bool open = true;

public:
    void arm(int threads, int wait) {
        lock_guard<mutex> l(m);
        need = threads, ms = wait, came = 0, open = threads == 0;
    }
    void pass() {
        unique_lock<mutex> l(m);
        if (open) return;
        if (++came < need) cv.wait_for(l, chrono::milliseconds(ms), [this] { return open; });
        open = true;
        cv.notify_all();
    }
    int met() {
        lock_guard<mutex> l(m);
        return came;
    }
};

void together(int n, const function<void(int)>& job) {
    vector<thread> all;
    for (int i = 0; i < n; i++) all.emplace_back(job, i);
    for (thread& t : all) t.join();
}

class CashTill : public Till {
public:
    set<string> refused;
    atomic<long long> receipts{0};
    Gate gate;
    long long charge(const string& person, int) override {
        gate.pass();
        return refused.count(person) ? 0 : ++receipts;
    }
};

int main() {
    Watchdog dog;
    CashTill till;
    auto desk = make_unique<BookingDesk>(10, till);
    int q, rounds = 0;
    cin >> q;
    while (q--) {
        string name, key, person;
        long long count, n;
        cin >> name;
        if (name == "desk") { cin >> n; desk = make_unique<BookingDesk>(n, till); }
        else if (name == "refuse") { cin >> person; till.refused.insert(person); }
        else if (name == "accept") { cin >> person; till.refused.erase(person); }
        else if (name == "left") cout << desk->left() << "\n";
        else if (name == "book") { cin >> key >> person >> count; cout << desk->book(key, person, count) << "\n"; }
        else if (name == "again") {
            cin >> key >> person >> count >> n;
            long long before = till.receipts;
            vector<long long> got(n);
            till.gate.arm(n, 25);
            together(n, [&](int i) { got[i] = desk->book(key, person, count); });
            till.gate.arm(0, 0);
            cout << "answers";
            for (long long x : set<long long>(got.begin(), got.end())) cout << " " << x;
            cout << " receipts " << till.receipts - before << "\n";
        } else {
            cin >> count >> n;
            string head = "guest-" + to_string(++rounds) + "-";
            vector<long long> got(n);
            till.gate.arm(min(n, desk->left() / count), 400);  // so many must meet at the till
            together(n, [&](int i) { got[i] = desk->book(head + to_string(i), "guest-" + to_string(i), count); });
            int met = till.gate.met(), ok = 0;
            till.gate.arm(0, 0);
            for (long long x : got) ok += x > 0;
            cout << "ok " << ok << " refused " << n - ok << " paying " << met << "\n";
        }
    }
}
