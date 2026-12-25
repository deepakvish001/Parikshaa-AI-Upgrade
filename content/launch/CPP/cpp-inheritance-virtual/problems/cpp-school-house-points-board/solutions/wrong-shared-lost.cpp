#include <iostream>
using namespace std;

class HouseBoard {
protected:
    int points;

public:
    HouseBoard(int start) : points(start) {}
    int total() const { return points; }
};

class PrefectBoard : public HouseBoard {
    static inline int cut = 0;

public:
    PrefectBoard(int start) : HouseBoard(start) {}
    void award(int x) {
        points += x;
        if (points > 100) {
            cut += points - 100;
            points = 100;
        }
    }
    void fine(int x) {
        points -= x;
        if (points < 0) points = 0;
    }
    int lost() const { return cut; }
};

void show(const HouseBoard& b) { cout << b.total() << '\n'; }

int main() {
    int r, b, q;
    cin >> r >> b >> q;
    PrefectBoard red(r), blue(b);
    while (q--) {
        int which, order, x;
        cin >> which >> order >> x;
        PrefectBoard& board = which == 1 ? red : blue;
        if (order == 1)
            board.award(x);
        else
            board.fine(x);
        show(board);
    }
    cout << red.lost() << ' ' << blue.lost() << '\n';
    return 0;
}
