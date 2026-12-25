#include <iostream>
#include <memory>
#include <vector>
using namespace std;

// Write the classes Gear and Shot here.
class Gear {
public:
    Gear(char kind, int id) {}
    static int onSet() { return 0; }
};
class Shot {
public:
    Shot(int id) {}
};

void rehearse(Shot copy, int x) {
    cout << "rehearse " << x << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    int q;
    cin >> q;
    vector<unique_ptr<Gear>> store;
    while (q--) {
        int t, x, y;
        cin >> t;
        if (t == 6) {
            cout << "onSet " << Gear::onSet() << '\n';
            continue;
        }
        cin >> x;
        if (t == 1) {
            Shot s(x);
            cout << "action " << x << '\n';
        } else if (t == 2) {
            Shot{x};
            cout << "after " << x << '\n';
        } else if (t == 3) {
            Shot s(x);
            rehearse(s, x);
            cout << "back " << x << '\n';
        } else if (t == 4) {
            cin >> y;
            Shot a(x);
            Shot b(y);
            cout << "action " << x << ' ' << y << '\n';
        } else {
            store.push_back(make_unique<Gear>('P', x));
        }
    }
    while (!store.empty()) store.pop_back();
    cout << "onSet " << Gear::onSet() << '\n';
    return 0;
}
