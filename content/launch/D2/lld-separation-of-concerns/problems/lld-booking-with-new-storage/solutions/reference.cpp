#include <bits/stdc++.h>
using namespace std;

struct Booking {
    string id, room;
    int start, end;
};

struct BookingStore {
    virtual ~BookingStore() = default;
    virtual void add(const Booking& booking) = 0;
    virtual void remove(const string& id) = 0;
    virtual vector<Booking> all() const = 0;
};

struct Output {
    virtual ~Output() = default;
    virtual void line(const string& text) = 0;
};

class MemoryStore : public BookingStore {
    vector<Booking> bookings;

public:
    void add(const Booking& booking) override { bookings.push_back(booking); }
    void remove(const string& id) override {
        bookings.erase(remove_if(bookings.begin(), bookings.end(), [&](const Booking& b) { return b.id == id; }),
                       bookings.end());
    }
    vector<Booking> all() const override { return bookings; }
};

class BookingDesk {
    shared_ptr<BookingStore> store;

    optional<Booking> find(const string& id) const {
        for (const Booking& b : store->all())
            if (b.id == id) return b;
        return nullopt;
    }
    bool clashes(const Booking& wanted) const {
        for (const Booking& b : day(wanted.room))
            if (b.id != wanted.id && b.start < wanted.end && wanted.start < b.end) return true;
        return false;
    }

public:
    explicit BookingDesk(shared_ptr<BookingStore> store) : store(store) {}
    string book(const string& id, const string& room, int start, int end) {
        if (start >= end) return "bad-time";
        if (find(id)) return "same-id";
        Booking wanted{id, room, start, end};
        if (clashes(wanted)) return "clash";
        store->add(wanted);
        return "booked";
    }
    string move(const string& id, int start, int end) {
        optional<Booking> old = find(id);
        if (!old) return "unknown";
        if (start >= end) return "bad-time";
        Booking wanted{id, old->room, start, end};
        if (clashes(wanted)) return "clash";
        store->remove(id);
        store->add(wanted);
        return "moved";
    }
    string cancel(const string& id) {
        if (!find(id)) return "unknown";
        store->remove(id);
        return "cancelled";
    }
    vector<Booking> day(const string& room) const {
        vector<Booking> found;
        for (const Booking& b : store->all())
            if (b.room == room) found.push_back(b);
        sort(found.begin(), found.end(), [](const Booking& a, const Booking& b) { return a.start < b.start; });
        return found;
    }
};

class BookingScreen {
    shared_ptr<BookingDesk> desk;
    shared_ptr<Output> output;

public:
    BookingScreen(shared_ptr<BookingDesk> desk, shared_ptr<Output> output) : desk(desk), output(output) {}
    void book(const string& id, const string& room, int start, int end) {
        output->line(id + " " + desk->book(id, room, start, end));
    }
    void move(const string& id, int start, int end) { output->line(id + " " + desk->move(id, start, end)); }
    void cancel(const string& id) { output->line(id + " " + desk->cancel(id)); }
    void day(const string& room) {
        vector<Booking> bookings = desk->day(room);
        for (const Booking& b : bookings)
            output->line(room + " " + to_string(b.start) + "-" + to_string(b.end) + " " + b.id);
        if (bookings.empty()) output->line(room + " free");
    }
};

// ---- The program around your classes. ----
class RowStore : public BookingStore {
    vector<string> rows;

public:
    void add(const Booking& b) override {
        rows.insert(rows.begin(), b.id + " " + b.room + " " + to_string(b.start) + " " + to_string(b.end));
    }
    void remove(const string& id) override {
        vector<string> kept;
        for (const string& row : rows)
            if (row.rfind(id + " ", 0) != 0) kept.push_back(row);
        rows = kept;
    }
    vector<Booking> all() const override {
        vector<Booking> made;
        for (const string& row : rows) {
            istringstream in(row);
            Booking b;
            in >> b.id >> b.room >> b.start >> b.end;
            made.push_back(b);
        }
        return made;
    }
};

class NumberedOutput : public Output {
    int lines = 0;

public:
    void line(const string& text) override { cout << ++lines << " " << text << "\n"; }
};

int main() {
    shared_ptr<BookingStore> memory = make_shared<MemoryStore>(), rows = make_shared<RowStore>(), store = memory;
    auto output = make_shared<NumberedOutput>();
    BookingScreen screen(make_shared<BookingDesk>(store), output);
    BookingDesk phone(store);
    int q, start, end;
    cin >> q;
    while (q--) {
        string name, id, room;
        cin >> name;
        if (name == "use") {
            cin >> name;
            store = name == "memory" ? memory : rows;
            screen = BookingScreen(make_shared<BookingDesk>(store), output);
            phone = BookingDesk(store);
        } else if (name == "book") {
            cin >> id >> room >> start >> end;
            screen.book(id, room, start, end);
        } else if (name == "move") {
            cin >> id >> start >> end;
            screen.move(id, start, end);
        } else if (name == "cancel") {
            cin >> id;
            screen.cancel(id);
        } else if (name == "day") {
            cin >> room;
            screen.day(room);
        } else if (name == "phone") {
            cin >> id >> room >> start >> end;
            cout << "phone " << phone.book(id, room, start, end) << "\n";
        } else {
            vector<string> ids;
            for (const Booking& b : store->all()) ids.push_back(b.id);
            sort(ids.begin(), ids.end());
            cout << "raw";
            for (const string& word : ids) cout << " " << word;
            cout << (ids.empty() ? " -\n" : "\n");
        }
    }
}
