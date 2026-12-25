#include <iostream>
#include <string>
using namespace std;

template <class T, int R, int C>
class Grid {
    T cell[R][C]{};

public:
    T& at(int r, int c) { return cell[r][c]; }
    const T& at(int r, int c) const { return cell[r][c]; }

    Grid<T, C, R> flip() const {
        Grid<T, C, R> t;
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++) t.at((r * C + c) / R, (r * C + c) % R) = cell[r][c];
        return t;
    }

    template <int K>
    Grid<T, R, K> operator*(const Grid<T, C, K>& other) const {
        Grid<T, R, K> res;
        for (int i = 0; i < R; i++)
            for (int k = 0; k < K; k++) {
                T sum{};
                for (int j = 0; j < C; j++) sum += cell[i][j] * other.at(j, k);
                res.at(i, k) = sum;
            }
        return res;
    }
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
