#include <iostream>
#include <vector>
using namespace std;

struct Rider {
    int ticket;
    int stop;
};

vector<int> getDown(vector<Rider>& bus, int stop) {
    vector<int> down;
    for (auto it = bus.begin(); it != bus.end();) {
        if (it->stop == stop) {
            down.push_back(it->ticket);
            size_t i = it - bus.begin();
            bus[i] = bus.back();
            bus.pop_back();
            it = bus.begin() + i;
        } else {
            ++it;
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
