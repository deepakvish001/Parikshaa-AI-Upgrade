#include <iostream>
#include <set>
#include <algorithm>
#include <iterator>
using namespace std;

// Write the class Route here.
class Route {
    set<int> stops;
public:
    void open(int km) {}
    void close(int km) {}
    int hereOrAhead(int x) { return -1; }
    int ahead(int x) { return -1; }
    int behind(int x) { return -1; }
    int total() const { return stops.size(); }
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
