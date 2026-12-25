#include <iostream>
#include <string>
using namespace std;

// Write the class template Grid<T, R, C> here, with at(), flip() and operator*.
template <class T, int R, int C>
class Grid {
    T none{};
public:
    T& at(int r, int c) { return none; }
    const T& at(int r, int c) const { return none; }
    Grid<T, C, R> flip() const { return {}; }
    template <int K>
    Grid<T, R, K> operator*(const Grid<T, C, K>& other) const { return {}; }
};

void showCell(long long v) { cout << v; }
void showCell(const string& s) { cout << (s.empty() ? "-" : s); }

template <class T, int R, int C>
void show(const Grid<T, R, C>& g) {
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (c) cout << ' ';
            showCell(g.at(r, c));
        }
        cout << '\n';
    }
}

int main() {
    Grid<long long, 3, 4> need;
    Grid<long long, 4, 2> price;
    Grid<string, 2, 3> sheet;
    int q;
    cin >> q;
    while (q--) {
        string cmd;
        cin >> cmd;
        if (cmd == "Q" || cmd == "P") {
            int r, c;
            long long v;
            cin >> r >> c >> v;
            if (cmd == "Q") need.at(r, c) = v;
            else price.at(r, c) = v;
        } else if (cmd == "S") {
            int r, c;
            cin >> r >> c;
            cin >> sheet.at(r, c);
        } else if (cmd == "NEED") {
            show(need.flip());
        } else if (cmd == "CALL") {
            show(sheet.flip());
        } else if (cmd == "COST") {
            show(need * price);
        } else {
            show((need * price).flip());
        }
    }
    cout << "done\n";
    return 0;
}
