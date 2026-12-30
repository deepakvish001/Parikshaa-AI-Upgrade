#include <bits/stdc++.h>
using namespace std;

// Asks the database: the office's name, or nullopt.
using Finder = function<optional<string>(int)>;

// Given: the 3 bits that belong to a PIN code; some may be the same.
array<int, 3> spots(int pin, int size) {
    return {pin % size, pin / 7 % size, pin % 1000 * 13 % size};
}

class PinDesk {
public:
    PinDesk(const vector<int>& pins, int size, int life, int limit, Finder find) {
        // TODO: the bits, the marks and the settings; find(pin) asks the database
    }

    optional<string> look(int now, int pin) {
        return nullopt;
    }

    void opened(int pin) {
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
