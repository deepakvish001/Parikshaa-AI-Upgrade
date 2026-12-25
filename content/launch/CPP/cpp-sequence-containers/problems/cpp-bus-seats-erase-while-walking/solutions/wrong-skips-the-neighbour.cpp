#include <iostream>
#include <vector>
using namespace std;

struct Rider {
    int ticket;
    int stop;
};

vector<int> getDown(vector<Rider>& bus, int stop) {
    vector<int> down;
    for (size_t i = 0; i < bus.size(); i++) {
        if (bus[i].stop == stop) {
            down.push_back(bus[i].ticket);
            bus.erase(bus.begin() + i);
        }
    }
    return down;
}

int main() {
    int q;
    cin >> q;
    vector<Rider> bus;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            Rider r;
            cin >> r.ticket >> r.stop;
            bus.push_back(r);
        } else {
            int stop;
            cin >> stop;
            vector<int> down = getDown(bus, stop);
            cout << down.size();
            for (int t : down) cout << ' ' << t;
            cout << ' ' << bus.size() << '\n';
        }
    }
    cout << "inside";
    for (const Rider& r : bus) cout << ' ' << r.ticket;
    cout << '\n';
    return 0;
}
