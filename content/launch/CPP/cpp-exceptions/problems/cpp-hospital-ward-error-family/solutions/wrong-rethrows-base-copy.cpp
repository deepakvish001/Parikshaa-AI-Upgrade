#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

struct Ward {
    int beds, blood, rare;
};

struct WardError : runtime_error {
    WardError(const string& m) : runtime_error(m) {}
};

struct NoBed : WardError {
    NoBed() : WardError("no bed") {}
};

class NoBlood : public WardError {
    int shortBy;

public:
    NoBlood(int m) : WardError("no blood"), shortBy(m) {}
    int missing() const { return shortBy; }
};

struct RareBlood : NoBlood {
    RareBlood(int m) : NoBlood(m) {}
};

void admit(Ward& w, int units, bool rare) {
    if (units <= 0) throw WardError("bad request");
    if (w.beds == 0) throw NoBed();
    w.beds--;
    try {
        int& stock = rare ? w.rare : w.blood;
        if (units > stock) {
            if (rare) throw RareBlood(units - stock);
            throw NoBlood(units - stock);
        }
        stock -= units;
    } catch (const NoBlood& e) {
        w.beds++;
        throw e;
    }
}

int main() {
    Ward w;
    int q;
    cin >> w.beds >> w.blood >> w.rare >> q;
    int total = w.beds;
    while (q--) {
        char op;
        cin >> op;
        try {
            if (op == 'D') {
                if (w.beds == total) throw WardError("empty ward");
                w.beds++;
                cout << "discharged";
            } else {
                int units, type;
                cin >> units >> type;
                admit(w, units, type == 1);
                cout << "admitted";
            }
        } catch (const RareBlood& e) {
            cout << "call donor " << e.missing();
        } catch (const NoBlood& e) {
            cout << "order blood " << e.missing();
        } catch (const NoBed&) {
            cout << "send away";
        } catch (const WardError& e) {
            cout << "error " << e.what();
        }
        cout << ' ' << w.beds << ' ' << w.blood << ' ' << w.rare << '\n';
    }
    return 0;
}
