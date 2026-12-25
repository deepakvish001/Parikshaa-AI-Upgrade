#include <bits/stdc++.h>
using namespace std;

const int SIZE = 1 << 16;

struct Line {
    vector<int> tree = vector<int>(SIZE + 1, 0);
    int total = 0;
    void change(int i, int d) {
        total += d;
        for (; i <= SIZE; i += i & -i) tree[i] += d;
    }
    int upto(int i) const {
        int s = 0;
        for (; i; i &= i - 1) s += tree[i];
        return s;
    }
    int kth(int k) const {
        int i = 0;
        for (int step = SIZE; step; step >>= 1)
            if (i + step <= SIZE && tree[i + step] < k) {
                i += step;
                k -= tree[i];
            }
        return i + 1;
    }
};

class BusDesk {
    int n, w, nextSeat = 1, confirmed = 0, cancelled = 0;
    priority_queue<int, vector<int>, greater<int>> freed;
    Line lines[2];
    vector<string> names{""};
    vector<int> senior{0}, seats{0};
    vector<char> state{' '};

    int waiting() const { return lines[0].total + lines[1].total; }
    int place(int i) const { return (senior[i] ? 0 : lines[1].total) + lines[senior[i]].upto(i); }

public:
    BusDesk(int seatCount, int limit) {
        n = seatCount;
        w = limit;
    }

    string book(const string& name, int old) {
        int seat = 0;
        if (!freed.empty()) {
            seat = freed.top();
            freed.pop();
        } else if (nextSeat <= n) {
            seat = nextSeat++;
        } else if (waiting() >= w) {
            return "SOLD OUT";
        }
        int i = names.size();
        names.push_back(name);
        senior.push_back(old);
        seats.push_back(seat);
        state.push_back(seat ? 'C' : 'W');  // viz: book
        if (seat) {
            confirmed++;
            return "CONFIRMED " + to_string(i) + " " + to_string(seat);
        }
        lines[old].change(i, 1);
        return "WAITING " + to_string(i) + " " + to_string(place(i));
    }

    string cancel(int i) {
        if (i >= (int)names.size()) return "NOT FOUND";
        if (state[i] == 'X') return "ALREADY CANCELLED";
        char before = state[i];
        state[i] = 'X';  // viz: cancel
        cancelled++;
        string done = "CANCELLED " + to_string(i);
        if (before == 'W') {
            lines[senior[i]].change(i, -1);
            return done;
        }
        confirmed--;
        int seat = seats[i];
        if (!waiting()) {
            freed.push(seat);
            return done;
        }
        int group = lines[1].total ? 1 : 0;
        int first = lines[group].kth(1);
        lines[group].change(first, -1);
        state[first] = 'C';
        seats[first] = seat;
        confirmed++;
        return done + " MOVED " + to_string(first) + " " + to_string(seat);
    }

    string status(int i) {
        if (i >= (int)names.size()) return "NOT FOUND";
        if (state[i] == 'C') return "CONFIRMED " + to_string(seats[i]);
        if (state[i] == 'W') return "WAITING " + to_string(place(i));
        return "CANCELLED";
    }

    string at(int k) {
        if (k > waiting()) return "NOBODY";
        int old = lines[1].total;
        int i = k <= old ? lines[1].kth(k) : lines[0].kth(k - old);
        return to_string(i) + " " + names[i];
    }

    string report() {
        return to_string(confirmed) + " " + to_string(waiting()) + " " + to_string(cancelled);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w, q;
    cin >> n >> w >> q;
    BusDesk desk(n, w);
    while (q--) {
        string command;
        cin >> command;
        if (command == "BOOK") {
            string name;
            int old;
            cin >> name >> old;
            cout << desk.book(name, old) << '\n';
        } else if (command == "REPORT") {
            cout << desk.report() << '\n';
        } else {
            int x;
            cin >> x;
            if (command == "CANCEL") cout << desk.cancel(x) << '\n';
            else if (command == "STATUS") cout << desk.status(x) << '\n';
            else cout << desk.at(x) << '\n';
        }
    }
    return 0;
}
