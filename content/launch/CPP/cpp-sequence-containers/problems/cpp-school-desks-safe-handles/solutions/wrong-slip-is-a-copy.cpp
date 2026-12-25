#include <iostream>
#include <deque>
#include <list>
#include <vector>
#include <iterator>
using namespace std;

class Row {
    deque<int> marks;
    deque<int> copies;

public:
    int* joinFront(int m) {
        marks.push_front(m);
        copies.push_back(m);
        return &copies.back();
    }
    int* joinBack(int m) {
        marks.push_back(m);
        copies.push_back(m);
        return &copies.back();
    }
    void leaveFront() {
        marks.pop_front();
    }
    void leaveBack() {
        marks.pop_back();
    }
    int& seat(int i) {
        return marks[i];
    }
    int size() const {
        return marks.size();
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Row row;
    vector<int*> slip(1, nullptr);
    vector<char> here(1, 0);
    deque<int> order;
    while (q--) {
        int t;
        cin >> t;
        if (t == 1 || t == 2) {
            int m;
            cin >> m;
            int k = slip.size();
            slip.push_back(t == 1 ? row.joinFront(m) : row.joinBack(m));
            here.push_back(1);
            if (t == 1) order.push_front(k);
            else order.push_back(k);
        } else if (t == 3 || t == 4) {
            if (order.empty()) {
                cout << "empty\n";
            } else if (t == 3) {
                here[order.front()] = 0;
                order.pop_front();
                row.leaveFront();
            } else {
                here[order.back()] = 0;
                order.pop_back();
                row.leaveBack();
            }
        } else if (t == 5 || t == 8) {
            int k, d = 0;
            cin >> k;
            if (t == 5) cin >> d;
            if (!here[k]) cout << "gone\n";
            else if (t == 5) *slip[k] += d;
            else cout << *slip[k] << '\n';
        } else {
            int p, d = 0;
            cin >> p;
            if (t == 6) cin >> d;
            if (p > (int)order.size()) cout << "none\n";
            else if (t == 6) row.seat(p - 1) += d;
            else cout << row.seat(p - 1) << '\n';
        }
    }
    int n = row.size();
    cout << n << '\n';
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << row.seat(i);
    cout << '\n';
    return 0;
}
