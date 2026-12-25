#include <iostream>
#include <set>
#include <algorithm>
#include <iterator>
using namespace std;

class Route {
    set<int> stops;

public:
    void open(int km) {
        stops.insert(km);
    }
    void close(int km) {
        stops.erase(km);
    }
    int hereOrAhead(int x) {
        auto it = std::lower_bound(stops.begin(), stops.end(), x);
        return it == stops.end() ? -1 : *it;
    }
    int ahead(int x) {
        auto it = std::upper_bound(stops.begin(), stops.end(), x);
        return it == stops.end() ? -1 : *it;
    }
    int behind(int x) {
        auto it = stops.lower_bound(x);
        if (it == stops.begin()) return -1;
        return *prev(it);
    }
    int total() const {
        return stops.size();
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Route route;
    while (q--) {
        int type, x;
        cin >> type >> x;
        if (type == 1) route.open(x);
        else if (type == 2) route.close(x);
        else {
            int a = route.hereOrAhead(x);
            int b = route.ahead(x);
            int c = route.behind(x);
            cout << a << ' ' << b << ' ' << c << '\n';
        }
    }
    cout << route.total() << '\n';
    return 0;
}
