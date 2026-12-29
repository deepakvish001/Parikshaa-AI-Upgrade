#include <bits/stdc++.h>
using namespace std;

class Ticket {
public:
    // TODO: the constructor is yours
    static int madeSoFar() { return 0; }
    string passenger() const { return ""; }
    string label() const { return ""; }
    int number() const { return 0; }
};

class BookingCounter {
public:
    explicit BookingCounter(string code) {}
    shared_ptr<Ticket> issue(const string& passenger) { return make_shared<Ticket>(); }
    bool cancel(const shared_ptr<Ticket>& ticket) { return false; }
    int issued() const { return 0; }
    int active() const { return 0; }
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
