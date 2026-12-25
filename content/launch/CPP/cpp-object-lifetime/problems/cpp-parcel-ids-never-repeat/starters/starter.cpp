#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

// Write the class Parcel here, with its static members.
class Parcel {
public:
    Parcel(int weight) {}
    int id() const { return 0; }
    int weight() const { return 0; }
    static int alive() { return 0; }
    static int made() { return 0; }
};

void peek(Parcel p) {
    cout << p.id() << ' ' << p.weight() << ' ' << Parcel::alive() << '\n';
}

int main() {
    int m, q;
    cin >> m >> q;
    vector<unique_ptr<Parcel>> slot(m + 1);
    while (q--) {
        string c;
        cin >> c;
        if (c == "stats") {
            cout << Parcel::alive() << ' ' << Parcel::made() << '\n';
            continue;
        }
        int s;
        cin >> s;
        if (c == "new") {
            int w;
            cin >> w;
            if (slot[s]) cout << "no\n";
            else {
                slot[s].reset(new Parcel(w));
                cout << slot[s]->id() << '\n';
            }
        } else if (c == "copy") {
            int b;
            cin >> b;
            if (!slot[s] || slot[b]) cout << "no\n";
            else {
                slot[b].reset(new Parcel(*slot[s]));
                cout << slot[b]->id() << '\n';
            }
        } else if (!slot[s]) {
            cout << "no\n";
        } else if (c == "drop") {
            slot[s].reset();
            cout << Parcel::alive() << '\n';
        } else {
            peek(*slot[s]);
        }
    }
    return 0;
}
