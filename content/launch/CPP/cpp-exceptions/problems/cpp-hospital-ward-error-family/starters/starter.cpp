#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

struct Ward {
    int beds, blood, rare;
};

// Write WardError, NoBed, NoBlood, RareBlood here.
struct WardError : runtime_error {
    WardError(const string& m) : runtime_error(m) {}
};
struct NoBed : WardError {
    NoBed() : WardError("no bed") {}
};
struct NoBlood : WardError {
    NoBlood(int m) : WardError("no blood") {}
    int missing() const { return 0; }
};
struct RareBlood : NoBlood {
    RareBlood(int m) : NoBlood(m) {}
};
void admit(Ward& w, int units, bool rare) {
    // your code here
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
