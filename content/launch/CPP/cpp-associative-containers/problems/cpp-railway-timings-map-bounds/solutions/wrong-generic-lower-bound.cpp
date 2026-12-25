#include <algorithm>
#include <iostream>
#include <iterator>
#include <map>
using namespace std;

class Timetable {
    map<int, int> board;

public:
    void put(int t, int train) {
        board[t] = train;
    }
    int fromTime(int t) const {
        auto it = lower_bound(board.begin(), board.end(), t, [](const pair<const int, int>& e, int v) { return e.first < v; });
        return it == board.end() ? -1 : it->second;
    }
    int afterTime(int t) const {
        auto it = board.upper_bound(t);
        return it == board.end() ? -1 : it->second;
    }
    int uptoTime(int t) const {
        auto it = board.upper_bound(t);
        if (it == board.begin()) return -1;
        return prev(it)->second;
    }
    int cancel(int a, int b) {
        auto from = board.lower_bound(a);
        auto to = board.upper_bound(b);
        int removed = distance(from, to);
        board.erase(from, to);
        return removed;
    }
    int total() const {
        return board.size();
    }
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
