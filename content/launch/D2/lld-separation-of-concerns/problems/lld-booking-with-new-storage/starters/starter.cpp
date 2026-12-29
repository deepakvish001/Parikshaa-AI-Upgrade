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

class OldBookings {
    // The old script. It works, but rules, list and sentences are one piece.
    vector<Booking> bookings;

public:
    string book(const string& id, const string& room, int start, int end) {
        if (start >= end) return id + " bad-time";
        for (const Booking& b : bookings)
            if (b.id == id) return id + " same-id";
        for (const Booking& b : bookings)
            if (b.room == room && start < b.end && b.start < end) return id + " clash";
        bookings.push_back({id, room, start, end});
        return id + " booked";
    }

    string cancel(const string& id) {
        for (size_t i = 0; i < bookings.size(); i++) {
            if (bookings[i].id != id) continue;
            bookings.erase(bookings.begin() + i);
            return id + " cancelled";
        }
        return id + " unknown";
    }
};

class MemoryStore : public BookingStore {
public:
    void add(const Booking& booking) override {} // TODO
    void remove(const string& id) override {}
    vector<Booking> all() const override { return {}; }
};

class BookingDesk {
public:
    explicit BookingDesk(shared_ptr<BookingStore> store) {}
    string book(const string& id, const string& room, int start, int end) { return ""; }
    string move(const string& id, int start, int end) { return ""; }
    string cancel(const string& id) { return ""; }
    vector<Booking> day(const string& room) const { return {}; }
};

class BookingScreen {
public:
    BookingScreen(shared_ptr<BookingDesk> desk, shared_ptr<Output> output) {}
    void book(const string& id, const string& room, int start, int end) {}
    void move(const string& id, int start, int end) {}
    void cancel(const string& id) {}
    void day(const string& room) {}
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
