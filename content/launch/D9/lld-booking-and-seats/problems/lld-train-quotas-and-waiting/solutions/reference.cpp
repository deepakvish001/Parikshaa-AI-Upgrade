#include <bits/stdc++.h>
using namespace std;

struct QuotaRule {
    virtual ~QuotaRule() = default;
    virtual bool allows(int age, bool woman) const = 0;
};

struct Notice {
    virtual ~Notice() = default;
    virtual void movedUp(int ticket, int seat) = 0;
};

struct Pool;

struct Ticket {
    int number;
    Pool* pool;
    int seat = 0;
    bool cancelled = false;
    Ticket(int number, Pool* pool) : number(number), pool(pool) {}
};

struct Pool {
    set<int> free;
    map<int, Ticket*> waiting;  // by ticket number, which is the order of coming

    int lowest() {
        int seat = *free.begin();
        free.erase(free.begin());
        return seat;
    }
    void add(Ticket& ticket) {
        if (free.empty()) waiting[ticket.number] = &ticket;
        else ticket.seat = lowest();
    }
    void remove(Ticket& ticket) {
        if (ticket.seat == 0) waiting.erase(ticket.number);
        else free.insert(ticket.seat);
        ticket.seat = 0;
    }
    void join(const Pool& other) {
        free.insert(other.free.begin(), other.free.end());
        waiting.insert(other.waiting.begin(), other.waiting.end());
    }
    void fill(Notice& notice) {
        while (!free.empty() && !waiting.empty()) {
            Ticket* ticket = waiting.begin()->second;
            waiting.erase(waiting.begin());
            ticket->seat = lowest();
            notice.movedUp(ticket->number, ticket->seat);
        }
    }
};

struct Quota {
    Pool pool;
    int longest;
    shared_ptr<QuotaRule> rule;
    Quota(int first, int seats, int longest, shared_ptr<QuotaRule> rule) : longest(longest), rule(move(rule)) {
        for (int seat = first; seat < first + seats; seat++) pool.free.insert(seat);
    }
    bool takes(int age, bool woman) const {
        return (!pool.free.empty() || (int)pool.waiting.size() < longest) && rule->allows(age, woman);
    }
};

class Train {
    shared_ptr<Notice> notice;
    map<string, unique_ptr<Quota>> quotas;
    vector<unique_ptr<Ticket>> tickets;
    Pool whole;
    int size = 0;
    bool charted = false;

public:
    explicit Train(shared_ptr<Notice> notice) : notice(move(notice)) {}
    bool addQuota(const string& name, int seats, int longest, shared_ptr<QuotaRule> rule) {
        if (charted || quotas.count(name)) return false;
        quotas[name] = make_unique<Quota>(size + 1, seats, longest, move(rule));
        size += seats;
        return true;
    }
    int book(const string& quota, int age, bool woman) {
        auto it = quotas.find(quota);
        if (charted || it == quotas.end() || !it->second->takes(age, woman)) return 0;
        Pool& pool = it->second->pool;
        tickets.push_back(make_unique<Ticket>(tickets.size() + 1, &pool));
        pool.add(*tickets.back());
        return tickets.size();
    }
    bool cancel(int number) {
        if (number > (int)tickets.size() || tickets[number - 1]->cancelled) return false;
        Ticket& ticket = *tickets[number - 1];
        ticket.cancelled = true;
        ticket.pool->remove(ticket);
        ticket.pool->fill(*notice);
        return true;
    }
    bool makeChart() {
        if (charted) return false;
        charted = true;
        for (const auto& quota : quotas) whole.join(quota.second->pool);
        for (auto& ticket : tickets) ticket->pool = &whole;
        whole.fill(*notice);
        return true;
    }
    string status(int number) const {
        if (number > (int)tickets.size()) return "unknown";
        const Ticket& ticket = *tickets[number - 1];
        if (ticket.cancelled) return "cancelled";
        if (ticket.seat > 0) return "seat " + to_string(ticket.seat);
        const auto& line = ticket.pool->waiting;
        return "waiting " + to_string(distance(line.begin(), line.find(number)) + 1);
    }
    vector<int> seats() const {
        vector<int> row(size, 0);
        for (const auto& ticket : tickets) if (ticket->seat > 0) row[ticket->seat - 1] = ticket->number;
        return row;
    }
};

// ---- The program around your classes. ----
struct All : QuotaRule {
    bool allows(int, bool) const override { return true; }
};

struct Women : QuotaRule {
    bool allows(int, bool woman) const override { return woman; }
};

struct FromAge : QuotaRule {
    int least;
    explicit FromAge(int least) : least(least) {}
    bool allows(int age, bool) const override { return age >= least; }
};

struct Printer : Notice {
    void movedUp(int ticket, int seat) override { cout << "up " << ticket << " " << seat << "\n"; }
};

int main() {
    int q;
    cin >> q;
    Train train(make_shared<Printer>());
    auto word = [](bool ok) { return ok ? "yes" : "no"; };
    while (q--) {
        string name, who, kind;
        int a, b;
        cin >> name;
        if (name == "quota") {
            cin >> who >> a >> b >> kind;
            shared_ptr<QuotaRule> rule;
            if (kind == "all") rule = make_shared<All>();
            else if (kind == "women") rule = make_shared<Women>();
            else {
                int least;
                cin >> least;
                rule = make_shared<FromAge>(least);
            }
            bool ok = train.addQuota(who, a, b, rule);
            cout << word(ok) << "\n";
        } else if (name == "book") {
            cin >> who >> a >> kind;
            cout << train.book(who, a, kind == "w") << "\n";
        } else if (name == "cancel") {
            cin >> a;
            bool ok = train.cancel(a);
            cout << word(ok) << "\n";
        } else if (name == "chart") {
            bool ok = train.makeChart();
            cout << word(ok) << "\n";
        } else if (name == "status") {
            cin >> a;
            cout << train.status(a) << "\n";
        } else {
            vector<int> row = train.seats();
            for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
            cout << (row.empty() ? "-\n" : "\n");
        }
    }
}
