#include <iostream>
#include <algorithm>
#include <deque>
#include <iterator>
#include <list>
#include <vector>
using namespace std;

class Yard {
    list<int> line;
    vector<list<int>::iterator> head, tail, where;
    deque<int> shed;

    int number(list<int>::iterator it) const {
        return *it > 0 ? *it : 0;
    }

public:
    Yard(int k, int maxCoach) : head(k + 1), tail(k + 1), where(maxCoach + 1) {
        for (int t = 1; t <= k; t++) {
            head[t] = line.insert(line.end(), 0);
            tail[t] = line.insert(line.end(), 0);
        }
    }
    void arrive(int c, int t) {
        where[c] = line.insert(tail[t], c);
    }
    void moveBehind(int c, int d) {
        line.splice(next(where[d]), line, where[c]);
    }
    void moveBlock(int a, int b, int t) {
        line.splice(tail[t], line, where[a], next(where[b]));
    }
    void scrap(int c) {
        line.erase(where[c]);
    }
    int behind(int c) {
        return number(next(find(line.begin(), line.end(), c)));
    }
    void toShed(int t) {
        auto it = next(head[t]);
        if (it == tail[t]) return;
        shed.push_back(*it);
        line.erase(it);
    }
    void fromShed(int t) {
        if (shed.empty()) return;
        int c = shed.front();
        shed.pop_front();
        where[c] = line.insert(next(head[t]), c);
    }
    int front(int t) {
        return number(next(head[t]));
    }
    int back(int t) {
        return number(prev(tail[t]));
    }
    vector<int> coaches(int t) {
        vector<int> out;
        for (auto it = next(head[t]); it != tail[t]; ++it) out.push_back(*it);
        return out;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    Yard yard(k, q);
    int made = 0;
    while (q--) {
        int op, x;
        cin >> op >> x;
        if (op == 1) {
            yard.arrive(++made, x);
        } else if (op == 2) {
            int d;
            cin >> d;
            yard.moveBehind(x, d);
        } else if (op == 3) {
            int b, t;
            cin >> b >> t;
            yard.moveBlock(x, b, t);
        } else if (op == 4) {
            yard.scrap(x);
        } else if (op == 5) {
            cout << yard.behind(x) << '\n';
        } else if (op == 6) {
            yard.toShed(x);
        } else if (op == 7) {
            yard.fromShed(x);
        } else {
            int f = yard.front(x);
            int b = yard.back(x);
            cout << f << ' ' << b << '\n';
        }
    }
    for (int t = 1; t <= k; t++) {
        vector<int> row = yard.coaches(t);
        if (row.empty()) cout << '-';
        for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
        cout << '\n';
    }
    return 0;
}
