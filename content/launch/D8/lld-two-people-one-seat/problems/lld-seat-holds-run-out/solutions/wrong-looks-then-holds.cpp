#include <bits/stdc++.h>
using namespace std;

struct Clock {
    virtual ~Clock() = default;
    virtual long long now() = 0;
};

class HoldDesk {
    struct Seat {
        string holder;
        long long end = 0;
        bool sold = false;
        bool isFree(long long now) const { return !sold && (holder.empty() || now >= end); }
        bool runsFor(const string& person, long long now) const { return !sold && holder == person && now < end; }
    };
    mutex m;
    map<string, Seat> seats;
    Clock& clock;
    long long minutes;

    Seat* find(const string& name) {
        auto it = seats.find(name);
        return it == seats.end() ? nullptr : &it->second;
    }

public:
    HoldDesk(const vector<string>& names, Clock& clock, long long minutes) : clock(clock), minutes(minutes) {
        for (const string& s : names) seats[s] = Seat();
    }
    bool hold(const string& seat, const string& person) {
        Seat seen;
        {
            lock_guard<mutex> lock(m);
            Seat* s = find(seat);
            if (!s) return false;
            seen = *s;
        }
        long long now = clock.now();
        if (seen.runsFor(person, now)) return true;
        if (!seen.isFree(now)) return false;
        lock_guard<mutex> lock(m);
        Seat* s = find(seat);
        s->holder = person;
        s->end = now + minutes;
        return true;
    }
    bool pay(const string& seat, const string& person) {
        lock_guard<mutex> lock(m);
        Seat* s = find(seat);
        if (!s || !s->runsFor(person, clock.now())) return false;
        s->sold = true;
        return true;
    }
    bool release(const string& seat, const string& person) {
        lock_guard<mutex> lock(m);
        Seat* s = find(seat);
        if (!s || !s->runsFor(person, clock.now())) return false;
        s->holder = "";
        return true;
    }
    string state(const string& seat) {
        lock_guard<mutex> lock(m);
        Seat* s = find(seat);
        if (!s) return "unknown";
        return s->sold ? "sold" : s->isFree(clock.now()) ? "free" : "held";
    }
    int freeCount() {
        lock_guard<mutex> lock(m);
        long long now = clock.now();
        int n = 0;
        for (const auto& [name, s] : seats) n += s.isFree(now);
        return n;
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

class HandClock : public Clock {
public:
    atomic<long long> minute{0};
    Gate gate;
    long long now() override {
        gate.pass();
        return minute;
    }
};

int main() {
    Watchdog dog;
    HandClock clock;
    auto desk = make_unique<HoldDesk>(vector<string>{"a1"}, clock, 5);
    string last = "nobody", line;
    int races = 0;
    getline(cin, line);
    for (int q = stoi(line); q > 0; q--) {
        getline(cin, line);
        stringstream in(line);
        string name, x;
        vector<string> a;
        in >> name;
        while (in >> x) a.push_back(x == "last" ? last : x);
        if (name == "desk") desk = make_unique<HoldDesk>(vector<string>(a.begin() + 1, a.end()), clock, stoll(a[0]));
        else if (name == "at") clock.minute = stoll(a[0]);
        else if (name == "hold") cout << (desk->hold(a[0], a[1]) ? "yes" : "no") << "\n";
        else if (name == "pay") cout << (desk->pay(a[0], a[1]) ? "yes" : "no") << "\n";
        else if (name == "release") cout << (desk->release(a[0], a[1]) ? "yes" : "no") << "\n";
        else if (name == "state") cout << desk->state(a[0]) << "\n";
        else if (name == "count") cout << desk->freeCount() << "\n";
        else {
            int n = stoi(a[2]), held = 0;
            string head = "guest-" + to_string(++races) + "-";
            vector<int> yes(n + 1);
            clock.gate.arm(n + 1, 25);
            together(n + 1, [&](int i) { yes[i] = i == n ? desk->pay(a[0], a[1]) : desk->hold(a[0], head + to_string(i)); });
            clock.gate.arm(0, 0);
            for (int i = 0; i < n; i++)
                if (yes[i]) held++, last = head + to_string(i);
            cout << "paid " << (yes[n] ? "yes" : "no") << " held " << held << "\n";
        }
    }
}
