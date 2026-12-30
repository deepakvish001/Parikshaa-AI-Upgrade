#include <bits/stdc++.h>
using namespace std;

// Asks the database: the office's name, or nullopt.
using Finder = function<optional<string>(int)>;

// Given: the 3 bits that belong to a PIN code; some may be the same.
array<int, 3> spots(int pin, int size) {
    return {pin % size, pin / 7 % size, pin % 1000 * 13 % size};
}

class PinDesk {
    struct Mark {
        int pin, end;
    };

    int size, life, limit;
    Finder find;
    vector<bool> bits;
    vector<Mark> marks;  // made first in front; at most limit, so a walk is short

    void turnOn(int pin) {
        for (int spot : spots(pin, size)) bits[spot] = true;
    }

    vector<Mark>::iterator markOf(int pin) {
        return find_if(marks.begin(), marks.end(), [&](const Mark& mark) { return mark.pin == pin; });
    }

public:
    PinDesk(const vector<int>& pins, int size, int life, int limit, Finder find)
        : size(size), life(life), limit(limit), find(find), bits(size) {
        for (int pin : pins) turnOn(pin);
    }

    optional<string> look(int now, int pin) {
        for (int spot : spots(pin, size))
            if (!bits[spot]) return nullopt;
        auto mark = markOf(pin);
        if (mark != marks.end()) {
            if (now < mark->end) return nullopt;
            marks.erase(mark);
        }
        optional<string> office = find(pin);
        if (!office) {
            if ((int)marks.size() == limit) marks.erase(marks.begin());
            marks.push_back({pin, now + life});
        }
        return office;
    }

    void opened(int pin) {
        turnOn(pin);
        auto mark = markOf(pin);
        if (mark != marks.end()) marks.erase(mark);
    }
};

// ---- The program around your class. ----
struct Row {
    string kind, office;
    int now, pin;
};

int main() {
    int q, size, life, limit;
    cin >> q >> size >> life >> limit;
    map<int, string> offices;
    vector<int> pins;
    vector<Row> rows;
    for (int i = 1; i < q; i++) {
        Row row;
        cin >> row.kind;
        if (row.kind == "have") {
            cin >> row.pin >> row.office;
            offices[row.pin] = row.office;
            pins.push_back(row.pin);
            continue;
        }
        cin >> row.now >> row.pin;
        if (row.kind == "open") cin >> row.office;
        rows.push_back(row);
    }
    int asked = 0;
    PinDesk desk(pins, size, life, limit, [&](int pin) -> optional<string> {
        asked++;
        auto it = offices.find(pin);
        if (it == offices.end()) return nullopt;
        return it->second;
    });
    for (auto& [kind, name, now, pin] : rows) {
        if (kind == "open") {
            offices[pin] = name;
            desk.opened(pin);
        } else if (kind == "close") {
            offices.erase(pin);
        } else {
            asked = 0;
            optional<string> office = desk.look(now, pin);
            cout << pin << " " << office.value_or("unknown") << " " << asked << "\n";
        }
    }
}
