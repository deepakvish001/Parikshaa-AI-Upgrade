#include <bits/stdc++.h>
using namespace std;

struct Squares {
    virtual ~Squares() = default;
    virtual bool isEmpty(int row, int col) const = 0;
};

class Piece {
    string team;

public:
    explicit Piece(string side) : team(move(side)) {}
    virtual ~Piece() = default;
    const string& side() const { return team; }
    virtual bool isKing() const { return false; }
    virtual bool reaches(const Squares& squares, int row, int col, int toRow, int toCol) const = 0;
};

class King : public Piece {
public:
    using Piece::Piece;
    bool reaches(const Squares& squares, int row, int col, int toRow, int toCol) const override { return false; } // TODO
};

class Rook : public Piece {
public:
    using Piece::Piece;
    bool reaches(const Squares& squares, int row, int col, int toRow, int toCol) const override { return false; }
};

class Bishop : public Piece {
public:
    using Piece::Piece;
    bool reaches(const Squares& squares, int row, int col, int toRow, int toCol) const override { return false; }
};

class Knight : public Piece {
public:
    using Piece::Piece;
    bool reaches(const Squares& squares, int row, int col, int toRow, int toCol) const override { return false; }
};

class Board : public Squares {
public:
    explicit Board(int size) {}
    bool isEmpty(int row, int col) const override { return false; }
    bool place(shared_ptr<Piece> piece, int row, int col) { return false; }
    string move(const string& side, int row, int col, int toRow, int toCol) { return ""; }
    vector<string> movesFrom(int row, int col) { return {}; }
    string state(const string& side) { return ""; }
};

// ---- The program around your classes. ----
class Scout : public Piece {
public:
    using Piece::Piece;
    bool reaches(const Squares& squares, int row, int col, int toRow, int toCol) const override {
        int down = abs(toRow - row), right = abs(toCol - col);
        return down * right == 0 && down + right == 2 && squares.isEmpty((row + toRow) / 2, (col + toCol) / 2);
    }
};

shared_ptr<Piece> make(const string& kind, const string& side) {
    if (kind == "king") return make_shared<King>(side);
    if (kind == "rook") return make_shared<Rook>(side);
    if (kind == "bishop") return make_shared<Bishop>(side);
    if (kind == "knight") return make_shared<Knight>(side);
    return make_shared<Scout>(side);
}

int main() {
    int q, now = 0;
    cin >> q;
    vector<Board> boards{Board(8), Board(8)};
    while (q--) {
        string name, kind, side;
        int a, b, c, d;
        cin >> name;
        Board& board = boards[now];
        if (name == "new") { cin >> a; board = Board(a); }
        else if (name == "other") now = 1 - now;
        else if (name == "place") {
            cin >> kind >> side >> a >> b;
            cout << (board.place(make(kind, side), a, b) ? "placed" : "refused") << "\n";
        } else if (name == "move") {
            cin >> side >> a >> b >> c >> d;
            cout << board.move(side, a, b, c, d) << "\n";
        } else if (name == "moves") {
            cin >> a >> b;
            string line;
            for (const auto& to : board.movesFrom(a, b)) line += (line.empty() ? "" : " ") + to;
            cout << (line.empty() ? "-" : line) << "\n";
        } else { cin >> side; cout << board.state(side) << "\n"; }
    }
}
