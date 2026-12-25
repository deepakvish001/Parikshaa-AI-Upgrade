#include <iostream>
using namespace std;

class HouseBoard {
protected:
    int points;

public:
    HouseBoard(int start) : points(start) {}
    int total() const { return points; }
};

// Write the class PrefectBoard here with award, fine and lost.
class PrefectBoard : public HouseBoard {
public:
    PrefectBoard(int start) : HouseBoard(start) {}
    void award(int x) {}
    void fine(int x) {}
    int lost() const { return 0; }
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
