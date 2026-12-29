#include <bits/stdc++.h>
using namespace std;

class Seat {
public:
    virtual ~Seat() = default;
    virtual const string& name() const = 0;
    virtual void lock() = 0;
    virtual bool try_lock() = 0;
    virtual void unlock() = 0;
    virtual string holder() const = 0;
    virtual void give(const string& person) = 0;
};

struct Cashier {
    virtual ~Cashier() = default;
    virtual bool take(const string& person, int seats) = 0;
};

class GroupDesk {
    map<string, Seat*> seats;
    Cashier& cashier;

public:
    GroupDesk(const vector<Seat*>& all, Cashier& cashier) : cashier(cashier) {
        for (Seat* s : all) seats[s->name()] = s;
    }
    string book(const string& person, const vector<string>& wanted) {
        map<string, Seat*> mine;  // each seat once, in the order of names
        for (const string& w : wanted) {
            auto it = seats.find(w);
            if (it == seats.end()) return "unknown";
            mine[w] = it->second;
        }
        auto open = [&] { for (auto& entry : mine) entry.second->unlock(); };
        for (auto& [name, seat] : mine) seat->lock();
        for (auto& [name, seat] : mine)
            if (!seat->holder().empty()) { open(); return "taken"; }
        if (!cashier.take(person, mine.size())) { open(); return "unpaid"; }
        for (auto& [name, seat] : mine) seat->give(person);
        open();
        return "ok";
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

Gate firstLock, paying;
atomic<int> faults(0);
thread_local int have = 0;

class HallSeat : public Seat {
    string id, person;
    mutex door;
    mutable mutex inside;
    atomic<thread::id> owner{thread::id()};

    void got() {
        owner = this_thread::get_id();
        if (++have == 1) firstLock.pass();
    }
    void check() const {
        if (!mine()) faults++;
    }

public:
    explicit HallSeat(const string& id) : id(id) {}
    bool mine() const { return owner.load() == this_thread::get_id(); }
    const string& name() const override { return id; }
    void lock() override {
        if (mine()) {  // a thread that waits for itself
            fputs("STUCK\n", stdout);
            fflush(stdout);
            _Exit(0);
        }
        door.lock();
        got();
    }
    bool try_lock() override {
        if (mine() || !door.try_lock()) return false;
        got();
        return true;
    }
    void unlock() override {
        if (!mine()) { faults++; return; }
        have--;
        owner = thread::id();
        door.unlock();
    }
    string holder() const override {
        check();
        lock_guard<mutex> l(inside);
        return person;
    }
    void give(const string& p) override {
        check();
        lock_guard<mutex> l(inside);
        person = p;
    }
    string look() const {
        lock_guard<mutex> l(inside);
        return person;
    }
};

class Till : public Cashier {
public:
    set<string> poor, broken;
    bool take(const string& person, int) override {
        paying.pass();
        if (broken.count(person)) throw runtime_error("the card machine is broken");
        return poor.count(person) == 0;
    }
};

struct Hall {
    vector<unique_ptr<HallSeat>> seats;
    unique_ptr<GroupDesk> desk;
    Hall(const vector<string>& names, Cashier& till) {
        vector<Seat*> all;
        for (const string& s : names) seats.push_back(make_unique<HallSeat>(s)), all.push_back(seats.back().get());
        desk = make_unique<GroupDesk>(all, till);
    }
};

int main() {
    Watchdog dog;
    Till till;
    auto hall = make_unique<Hall>(vector<string>{}, till);
    string line;
    getline(cin, line);
    for (int q = stoi(line); q > 0; q--) {
        getline(cin, line);
        stringstream in(line);
        string name, x;
        vector<string> a;
        in >> name;
        while (in >> x) a.push_back(x);
        if (name == "hall") hall = make_unique<Hall>(a, till);
        else if (name == "poor") till.poor.insert(a[0]);
        else if (name == "broken") till.broken.insert(a[0]);
        else if (name == "show") {
            for (size_t i = 0; i < hall->seats.size(); i++) {
                string p = hall->seats[i]->look();
                cout << (i ? " " : "") << (p.empty() ? "-" : p);
            }
            cout << "\n";
        } else if (name == "book") {
            faults = 0;
            string said;
            try {
                said = hall->desk->book(a[0], vector<string>(a.begin() + 1, a.end()));
            } catch (const runtime_error&) {
                said = "error";
            }
            for (auto& s : hall->seats) faults += s->mine();
            cout << said << (faults ? " broken" : "") << endl;
        } else {
            vector<vector<string>> groups(1);
            set<string> all;
            size_t names = 0;
            for (const string& w : a) {
                if (w == "/") groups.emplace_back();
                else groups.back().push_back(w), all.insert(w), names++;
            }
            int n = groups.size(), ok = 0, taken = 0;
            Hall own(vector<string>(all.begin(), all.end()), till);
            vector<string> said(n);
            faults = 0;
            firstLock.arm(n, 25);
            paying.arm(names == all.size() ? n : 1, 400);  // groups that share nothing must meet here
            together(n, [&](int i) { said[i] = own.desk->book("guest-" + to_string(i), groups[i]); });
            int met = paying.met();
            firstLock.arm(0, 0);
            paying.arm(0, 0);
            map<string, string> should;
            for (int i = 0; i < n; i++) {
                taken += said[i] == "taken";
                if (said[i] != "ok") continue;
                ok++;
                for (const string& s : groups[i]) should[s] = "guest-" + to_string(i);
            }
            bool whole = faults == 0;
            for (auto& s : own.seats) whole = whole && s->look() == should[s->name()];
            cout << "ok " << ok << " taken " << taken << " whole " << (whole ? "yes" : "no") << " paying " << met << endl;
        }
    }
}
