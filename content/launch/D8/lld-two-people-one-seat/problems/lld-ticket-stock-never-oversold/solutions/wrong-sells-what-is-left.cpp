#include <bits/stdc++.h>
using namespace std;

struct PriceList {
    virtual ~PriceList() = default;
    virtual long long priceOf(const string& show, long long left) = 0;
};

class TicketStock {
    mutex m;
    map<string, long long> stock;
    long long money = 0;
    PriceList& prices;

public:
    explicit TicketStock(PriceList& prices) : prices(prices) {}
    void add(const string& show, long long count) {
        lock_guard<mutex> lock(m);
        stock[show] += count;
    }
    long long sell(const string& show, long long count) {
        lock_guard<mutex> lock(m);
        auto it = stock.find(show);
        if (it == stock.end() || it->second == 0) return -1;
        count = min(count, it->second);
        long long pay = prices.priceOf(show, it->second) * count;
        it->second -= count;
        money += pay;
        return pay;
    }
    long long left(const string& show) {
        lock_guard<mutex> lock(m);
        auto it = stock.find(show);
        return it == stock.end() ? 0 : it->second;
    }
    long long taken() {
        lock_guard<mutex> lock(m);
        return money;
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

class RisingPrice : public PriceList {
public:
    Gate gate;
    long long priceOf(const string&, long long left) override {
        gate.pass();
        return max(10LL, 500 - left);
    }
};

int main() {
    Watchdog dog;
    RisingPrice prices;
    TicketStock stock(prices);
    int q;
    cin >> q;
    while (q--) {
        string name, show;
        long long people, tries, count;
        cin >> name;
        if (name == "taken") { cout << stock.taken() << "\n"; continue; }
        cin >> show;
        if (name == "left") cout << stock.left(show) << "\n";
        else if (name == "add") { cin >> count; stock.add(show, count); }
        else if (name == "sell") { cin >> count; cout << stock.sell(show, count) << "\n"; }
        else {
            cin >> people >> tries >> count;
            atomic<long long> sold(0), refused(0), money(0);
            prices.gate.arm(people, 25);
            together(people, [&](int) {
                for (int t = 0; t < tries; t++) {
                    long long pay = stock.sell(show, count);
                    if (pay < 0) refused++;
                    else sold++, money += pay;
                }
            });
            prices.gate.arm(0, 0);
            cout << "sold " << sold << " refused " << refused << " money " << money << "\n";
        }
    }
}
