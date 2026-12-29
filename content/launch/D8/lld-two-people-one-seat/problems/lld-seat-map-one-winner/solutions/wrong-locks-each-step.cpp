#include <bits/stdc++.h>
using namespace std;

struct Desk {
    virtual ~Desk() = default;
    virtual bool allows(const string& person) = 0;
};

class SeatMap {
    mutex m;
    vector<string> order;
    map<string, string> owners;
    Desk& desk;

public:
    SeatMap(const vector<string>& seats, Desk& desk) : order(seats), desk(desk) {
        for (const string& s : seats) owners[s] = "";
    }
    bool book(const string& seat, const string& person) {
        {
            lock_guard<mutex> lock(m);
            auto it = owners.find(seat);
            if (it == owners.end() || !it->second.empty()) return false;
        }
        if (!desk.allows(person)) return false;
        lock_guard<mutex> lock(m);
        owners[seat] = person;
        return true;
    }
    bool cancel(const string& seat, const string& person) {
        lock_guard<mutex> lock(m);
        auto it = owners.find(seat);
        if (it == owners.end() || it->second != person) return false;
        it->second = "";
        return true;
    }
    string owner(const string& seat) {
        lock_guard<mutex> lock(m);
        auto it = owners.find(seat);
        return it == owners.end() ? "" : it->second;
    }
    vector<string> freeSeats() {
        lock_guard<mutex> lock(m);
        vector<string> out;
        for (const string& s : order)
            if (owners[s].empty()) out.push_back(s);
        return out;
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

class FrontDesk : public Desk {
public:
    set<string> blocked;
    int asked = 0;
    Gate gate;
    bool allows(const string& person) override {
        gate.pass();
        if (person.rfind("guest", 0) != 0) asked++;
        return blocked.count(person) == 0;
    }
};

string show(const string& person) { return person.empty() ? "-" : person.rfind("guest", 0) == 0 ? "guest" : person; }

int main() {
    Watchdog dog;
    FrontDesk desk;
    map<string, unique_ptr<SeatMap>> halls;
    string last = "nobody", line;
    int rushes = 0;
    getline(cin, line);
    for (int q = stoi(line); q > 0; q--) {
        getline(cin, line);
        stringstream in(line);
        string name, x;
        vector<string> a;
        in >> name;
        while (in >> x) a.push_back(x == "last" ? last : x);
        if (name == "block") { desk.blocked.insert(a[0]); continue; }
        if (name == "asked") { cout << desk.asked << "\n"; continue; }
        if (name == "hall") { halls[a[0]] = make_unique<SeatMap>(vector<string>(a.begin() + 1, a.end()), desk); continue; }
        SeatMap& hall = *halls[a[0]];
        if (name == "book") cout << (hall.book(a[1], a[2]) ? "yes" : "no") << "\n";
        else if (name == "cancel") cout << (hall.cancel(a[1], a[2]) ? "yes" : "no") << "\n";
        else if (name == "owner") cout << show(hall.owner(a[1])) << "\n";
        else if (name == "free") {
            string out;
            for (const string& s : hall.freeSeats()) out += (out.empty() ? "" : " ") + s;
            cout << (out.empty() ? "-" : out) << "\n";
        } else {
            int n = stoi(a[2]), won = 0;
            string head = "guest-" + to_string(++rushes) + "-";
            vector<int> yes(n);
            desk.gate.arm(n, 25);
            together(n, [&](int i) { yes[i] = hall.book(a[1], head + to_string(i)); });
            desk.gate.arm(0, 0);
            for (int i = 0; i < n; i++)
                if (yes[i]) won++, last = head + to_string(i);
            string now = hall.owner(a[1]);
            cout << "won " << won << " owner " << (won == 1 && now != last ? "wrong" : show(now)) << "\n";
        }
    }
}
