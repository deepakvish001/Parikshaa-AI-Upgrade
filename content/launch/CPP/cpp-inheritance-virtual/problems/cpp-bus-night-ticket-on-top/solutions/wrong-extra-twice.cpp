#include <iostream>
#include <vector>
using namespace std;

class Ticket {
    int base, rate;

public:
    Ticket(int base, int rate) : base(base), rate(rate) {}
    virtual ~Ticket() = default;
    virtual int fare(int km) const { return base + rate * km; }
};

class NightTicket : public Ticket {
    int extra;

public:
    NightTicket(int base, int rate, int extra) : Ticket(base, rate), extra(extra) {}
    int fare(int km) const override { return Ticket::fare(km) + extra; }
};

class LuggageNightTicket : public NightTicket {
    int bags;

public:
    LuggageNightTicket(int base, int rate, int extra, int bags)
        : NightTicket(base, rate, extra), bags(bags) {}
    int fare(int km) const override {
        int f = NightTicket::fare(km);
        if (km > 0) f += 15 * bags;
        f += NightTicket::fare(km) - Ticket::fare(km);
        return f;
    }
};

int main() {
    int base, rate, extra, q;
    cin >> base >> rate >> extra >> q;
    vector<Ticket*> tickets;
    vector<int> kms;
    while (q--) {
        int kind, km;
        cin >> kind >> km;
        if (kind == 1) {
            tickets.push_back(new Ticket(base, rate));
        } else if (kind == 2) {
            tickets.push_back(new NightTicket(base, rate, extra));
        } else {
            int bags;
            cin >> bags;
            tickets.push_back(new LuggageNightTicket(base, rate, extra, bags));
        }
        kms.push_back(km);
    }
    long long total = 0;
    for (size_t i = 0; i < tickets.size(); i++) {
        int f = tickets[i]->fare(kms[i]);
        cout << f << '\n';
        total += f;
    }
    cout << total << '\n';
    for (Ticket* t : tickets) delete t;
    return 0;
}
