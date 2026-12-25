#include <functional>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
using namespace std;

struct EngineFault : runtime_error {
    int code;
    EngineFault(int code) : runtime_error("engine"), code(code) {}
};

char seatAt(const vector<string>& bus, int row, int seat) {
    char c = bus.at(row - 1).at(seat - 1);
    if (c == '#') throw invalid_argument("broken");
    return c;
}

void runLogged(const function<void()>& job, int& faults) {
    try {
        job();
    } catch (const exception& e) {
        faults++;
        throw e;
    } catch (...) {
        faults++;
        throw;
    }
}

int main() {
    int r, q;
    cin >> r >> q;
    vector<string> bus(r);
    for (auto& s : bus) cin >> s;
    int faults = 0;
    while (q--) {
        int kind;
        cin >> kind;
        try {
            if (kind == 1) {
                int row, seat;
                cin >> row >> seat;
                char c = '?';
                runLogged([&] { c = seatAt(bus, row, seat); }, faults);
                cout << (c == '.' ? "free" : c == 'x' ? "taken" : "?") << '\n';
            } else {
                int code;
                cin >> code;
                runLogged([&] {
                    if (kind == 2) throw EngineFault(code);
                    throw code;
                }, faults);
                cout << "silent\n";
            }
        } catch (const out_of_range&) {
            cout << "no such seat\n";
        } catch (const invalid_argument&) {
            cout << "broken seat\n";
        } catch (const EngineFault& e) {
            cout << "engine " << e.code << '\n';
        } catch (int code) {
            cout << "shout " << code << '\n';
        } catch (const exception&) {
            cout << "unknown\n";
        }
    }
    cout << "faults " << faults << '\n';
    return 0;
}
