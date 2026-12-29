#include <bits/stdc++.h>
using namespace std;

struct Ticket {
    virtual ~Ticket() = default;
    virtual void ride(int km) = 0;
    virtual long long fare() const = 0;
};

class OrdinaryTicket : public Ticket {
    long long total = 0;

public:
    void ride(int km) override { total += km; }
    long long fare() const override { return 2 * total; }
};

class ExpressTicket : public Ticket {
    long long sum = 0;

public:
    void ride(int km) override { sum += 3LL * km + 20; }
    long long fare() const override { return sum; }
};

class DayTicket : public Ticket {
public:
    void ride(int) override {}
    long long fare() const override { return 100; }
};

class TicketFactory {
public:
    unique_ptr<Ticket> create(const string& kind) const {
        if (kind == "ordinary") return make_unique<OrdinaryTicket>();
        if (kind == "express") return make_unique<ExpressTicket>();
        if (kind == "day") return make_unique<DayTicket>();
        throw invalid_argument("unknown ticket: " + kind);
    }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    TicketFactory factory;
    map<string, unique_ptr<Ticket>> tickets;
    while (q--) {
        string name, who;
        cin >> name >> who;
        if (name == "buy") {
            string kind;
            cin >> kind;
            try {
                auto made = factory.create(kind);
                tickets[who] = move(made);
                cout << "sold\n";
            } catch (const invalid_argument&) {
                cout << "refused\n";
            }
            continue;
        }
        auto& ticket = tickets[who];
        if (name == "ride") {
            int km;
            cin >> km;
            if (ticket) ticket->ride(km);
        } else if (ticket) {
            cout << ticket->fare() << "\n";
        } else {
            cout << "none\n";
        }
    }
}
