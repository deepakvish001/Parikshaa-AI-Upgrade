#include <iostream>
#include <map>
#include <set>
#include <vector>
using namespace std;

// Write the class Ward here with arrive, call, change, leave and last.
class Ward {
public:
    bool arrive(int id, int severity) { return false; }
    int call() { return -1; }
    bool change(int id, int severity) { return false; }
    bool leave(int id) { return false; }
    int last() { return -1; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    Ward ward;
    int q;
    cin >> q;
    while (q--) {
        int kind, id = 0, severity = 0;
        cin >> kind;
        if (kind == 2) {
            cout << ward.call() << '\n';
        } else if (kind == 5) {
            cout << ward.last() << '\n';
        } else {
            cin >> id;
            bool ok;
            if (kind == 4) {
                ok = ward.leave(id);
            } else {
                cin >> severity;
                ok = kind == 1 ? ward.arrive(id, severity) : ward.change(id, severity);
            }
            cout << (ok ? "yes" : "no") << '\n';
        }
    }
    return 0;
}
