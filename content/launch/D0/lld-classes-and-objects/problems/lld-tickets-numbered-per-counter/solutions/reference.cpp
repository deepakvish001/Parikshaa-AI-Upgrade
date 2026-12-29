#include <bits/stdc++.h>
using namespace std;

class Ticket {
    inline static int made = 0;
    string who, text;
    int place;

public:
    Ticket(string passenger, string label) : who(move(passenger)), text(move(label)), place(++made) {}
    static int madeSoFar() { return made; }
    string passenger() const { return who; }
    string label() const { return text; }
    int number() const { return place; }
};

class BookingCounter {
    string code;
    int sold = 0;
    set<shared_ptr<Ticket>> valid;

public:
    explicit BookingCounter(string code) : code(move(code)) {}
    shared_ptr<Ticket> issue(const string& passenger) {
        sold++;
        auto ticket = make_shared<Ticket>(passenger, code + "-" + to_string(sold));
        valid.insert(ticket);
        return ticket;
    }
    bool cancel(const shared_ptr<Ticket>& ticket) { return valid.erase(ticket) > 0; }
    int issued() const { return sold; }
    int active() const { return (int)valid.size(); }
};

// ---- The program around your classes. ----
int main() {
    int q, k;
    cin >> q;
    map<string, unique_ptr<BookingCounter>> counters;
    vector<shared_ptr<Ticket>> tickets;
    while (q--) {
        string command, id, word;
        cin >> command;
        if (command == "open") {
            cin >> id >> word;
            counters[id] = make_unique<BookingCounter>(word);
        } else if (command == "issue") {
            cin >> id >> word;
            tickets.push_back(counters[id]->issue(word));
            cout << tickets.back()->label() << " " << tickets.back()->number() << "\n";
        } else if (command == "cancel") {
            cin >> id >> k;
            cout << (counters[id]->cancel(tickets[k - 1]) ? "ok" : "refused") << "\n";
        } else if (command == "show") {
            cin >> k;
            const Ticket& t = *tickets[k - 1];
            cout << t.passenger() << " " << t.label() << " " << t.number() << "\n";
        } else if (command == "counts") {
            cin >> id;
            cout << counters[id]->issued() << " " << counters[id]->active() << "\n";
        } else cout << Ticket::madeSoFar() << "\n";
    }
}
