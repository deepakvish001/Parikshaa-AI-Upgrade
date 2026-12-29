#include <bits/stdc++.h>
using namespace std;

struct Clock {
    virtual ~Clock() = default;
    virtual int now() const = 0;
};

struct Sender {
    virtual ~Sender() = default;
    virtual bool send(const string& who, const string& text) = 0;
};

struct Reminder {
    int id, due;
    string who, text;
};

struct ReminderStore {
    virtual ~ReminderStore() = default;
    virtual int add(int due, const string& who, const string& text) = 0;
    virtual vector<Reminder> waiting() const = 0;
    virtual bool remove(int id) = 0;
};

class ReminderService {
    // TODO: use what is handed in
    int minute = 0;  // one tick is one minute
    vector<Reminder> kept;

public:
    ReminderService(Clock& clock, Sender& sender, ReminderStore& store) {}
    int remind(const string& who, int minutes, const string& text) {
        kept.push_back({int(kept.size()) + 1, minute + minutes, who, text});
        return kept.size();
    }

    bool cancel(int id) {
        for (auto& r : kept)
            if (r.id == id && r.due >= minute) {
                r.due = -1;
                return true;
            }
        return false;
    }

    int tick() {
        int sent = 0;
        for (auto& r : kept)
            if (r.due == minute) {
                cout << r.who << " " << r.text << "\n";
                sent++;
            }
        minute++;
        return sent;
    }
};

// ---- The program around your class. ----
struct HandClock : Clock {
    int minute = 0;
    int now() const override { return minute; }
};

struct Phones : Sender {
    HandClock& clock;
    set<string> off;
    int slow = 0;
    explicit Phones(HandClock& clock) : clock(clock) {}
    bool send(const string& who, const string& text) override {
        clock.minute += slow;
        bool ok = !off.count(who);
        cout << who << " " << text << (ok ? " ok\n" : " failed\n");
        return ok;
    }
};

class ListStore : public ReminderStore {
    map<int, Reminder> kept;
    int last = 0;

public:
    int add(int due, const string& who, const string& text) override {
        ++last;
        kept[last] = {last, due, who, text};
        return last;
    }

    vector<Reminder> waiting() const override {
        vector<Reminder> answer;
        for (auto& [id, r] : kept) answer.push_back(r);
        return answer;
    }

    bool remove(int id) override { return kept.erase(id) > 0; }
};

int main() {
    int q, m;
    cin >> q;
    HandClock clock;
    Phones phones(clock);
    ListStore store;
    auto service = make_unique<ReminderService>(clock, phones, store);
    while (q--) {
        string name, who, text;
        cin >> name;
        if (name == "wait") { cin >> m; clock.minute += m; }
        else if (name == "remind") { cin >> who >> m >> text; cout << service->remind(who, m, text) << "\n"; }
        else if (name == "cancel") { cin >> m; cout << (service->cancel(m) ? "yes" : "no") << "\n"; }
        else if (name == "tick") { int arrived = service->tick(); cout << arrived << "\n"; }
        else if (name == "off") { cin >> who; phones.off.insert(who); }
        else if (name == "on") { cin >> who; phones.off.erase(who); }
        else if (name == "slow") cin >> phones.slow;
        else service = make_unique<ReminderService>(clock, phones, store);
    }
}
