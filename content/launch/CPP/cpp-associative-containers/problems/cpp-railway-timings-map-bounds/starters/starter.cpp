#include <algorithm>
#include <iostream>
#include <iterator>
#include <map>
using namespace std;

// Write the class Timetable here.
class Timetable {
public:
    void put(int t, int train) {}
    int fromTime(int t) const { return -1; }
    int afterTime(int t) const { return -1; }
    int uptoTime(int t) const { return -1; }
    int cancel(int a, int b) { return 0; }
    int total() const { return 0; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Timetable station;
    while (q--) {
        int kind, t;
        cin >> kind >> t;
        if (kind == 1) {
            int train;
            cin >> train;
            station.put(t, train);
        } else if (kind == 2) {
            cout << station.fromTime(t) << '\n';
        } else if (kind == 3) {
            cout << station.afterTime(t) << '\n';
        } else if (kind == 4) {
            cout << station.uptoTime(t) << '\n';
        } else {
            int b;
            cin >> b;
            cout << station.cancel(t, b) << '\n';
        }
    }
    cout << station.total() << '\n';
    return 0;
}
