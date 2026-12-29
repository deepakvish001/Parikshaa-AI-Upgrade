#include <bits/stdc++.h>
using namespace std;

class Board;

struct Piece {
    virtual ~Piece() = default;
    virtual string side() const = 0;
    virtual vector<pair<int, int>> moves(const Board& board, int row, int col) const = 0;
};

class Board {
public:
    Board(int rows, int cols) {} // TODO
    bool put(shared_ptr<Piece> piece, int row, int col) { return false; }
    shared_ptr<Piece> at(int row, int col) const { return nullptr; }
    bool canLand(const string& side, int row, int col) const { return false; }
    vector<pair<int, int>> moves(int row, int col) const { return {}; }
    bool move(int row, int col, int toRow, int toCol) { return false; }
};

class Cart : public Piece {
public:
    Cart(string side, int reach) {}
    string side() const override { return ""; }
    vector<pair<int, int>> moves(const Board& board, int row, int col) const override { return {}; }
};

class Frog : public Piece {
public:
    explicit Frog(string side) {}
    string side() const override { return ""; }
    vector<pair<int, int>> moves(const Board& board, int row, int col) const override { return {}; }
};

// ---- The program around your classes. ----
class Sparrow : public Piece {
    string mySide;

public:
    explicit Sparrow(string side) : mySide(side) {}
    string side() const override { return mySide; }
    vector<pair<int, int>> moves(const Board& board, int row, int col) const override {
        vector<pair<int, int>> cells;
        for (int r : {row + 1, row - 1})
            for (int c : {col + 1, col - 1})
                if (board.canLand(mySide, r, c)) cells.push_back({r, c});
        return cells;
    }
};

int main() {
    int q;
    cin >> q;
    unique_ptr<Board> board;
    while (q--) {
        string name, side;
        int a, b, c, d;
        shared_ptr<Piece> piece;
        cin >> name;
        if (name == "cart") { cin >> side >> c; piece = make_shared<Cart>(side, c); }
        if (name == "frog") { cin >> side; piece = make_shared<Frog>(side); }
        if (name == "sparrow") { cin >> side; piece = make_shared<Sparrow>(side); }
        cin >> a >> b;
        if (name == "board") board = make_unique<Board>(a, b);
        else if (piece) cout << (board->put(piece, a, b) ? "yes\n" : "no\n");
        else if (name == "at") { auto there = board->at(a, b); cout << (there ? there->side() : "empty") << "\n"; }
        else if (name == "move") { cin >> c >> d; cout << (board->move(a, b, c, d) ? "yes\n" : "no\n"); }
        else {
            string line;
            for (auto [r, k] : board->moves(a, b)) line += (line.empty() ? "" : " ") + to_string(r) + ":" + to_string(k);
            cout << (line.empty() ? "-" : line) << "\n";
        }
    }
}
