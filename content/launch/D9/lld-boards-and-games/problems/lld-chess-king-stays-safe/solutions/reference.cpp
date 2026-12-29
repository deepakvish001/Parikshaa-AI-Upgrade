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

bool clearBetween(const Squares& squares, int row, int col, int toRow, int toCol) {
    int steps = max(abs(toRow - row), abs(toCol - col));
    int down = (toRow - row) / steps, right = (toCol - col) / steps;
    for (int i = 1; i < steps; i++) {
        if (!squares.isEmpty(row + down * i, col + right * i)) return false;
    }
    return true;
}

class King : public Piece {
public:
    using Piece::Piece;
    bool isKing() const override { return true; }
    bool reaches(const Squares&, int row, int col, int toRow, int toCol) const override {
        return max(abs(toRow - row), abs(toCol - col)) == 1;
    }
};

class Rook : public Piece {
public:
    using Piece::Piece;
    bool reaches(const Squares& squares, int row, int col, int toRow, int toCol) const override {
        return (row == toRow || col == toCol) && clearBetween(squares, row, col, toRow, toCol);
    }
};

class Bishop : public Piece {
public:
    using Piece::Piece;
    bool reaches(const Squares& squares, int row, int col, int toRow, int toCol) const override {
        return abs(toRow - row) == abs(toCol - col) && clearBetween(squares, row, col, toRow, toCol);
    }
};

class Knight : public Piece {
public:
    using Piece::Piece;
    bool reaches(const Squares&, int row, int col, int toRow, int toCol) const override {
        return abs(toRow - row) * abs(toCol - col) == 2;
    }
};

class Board : public Squares {
    using Spot = pair<int, int>;
    int size;
    map<Spot, shared_ptr<Piece>> pieces;

    bool inside(Spot s) const { return s.first >= 0 && s.first < size && s.second >= 0 && s.second < size; }

    const Spot* kingOf(const string& side) const {
        for (const auto& [at, p] : pieces) {
            if (p->isKing() && p->side() == side) return &at;
        }
        return nullptr;
    }

    bool canGo(Spot from, Spot to) const {
        if (from == to || !inside(to)) return false;
        const auto& piece = pieces.at(from);
        auto there = pieces.find(to);
        if (there != pieces.end() && (there->second->isKing() || there->second->side() == piece->side())) return false;
        return piece->reaches(*this, from.first, from.second, to.first, to.second);
    }

    bool underAttack(const string& side) const {
        const Spot* king = kingOf(side);
        if (!king) return false;
        for (const auto& [at, p] : pieces) {
            if (p->side() != side && p->reaches(*this, at.first, at.second, king->first, king->second)) return true;
        }
        return false;
    }

    shared_ptr<Piece> shift(Spot from, Spot to) {
        shared_ptr<Piece> taken;
        auto there = pieces.find(to);
        if (there != pieces.end()) taken = there->second;
        pieces[to] = pieces[from];
        pieces.erase(from);
        return taken;
    }

    bool opensKing(Spot from, Spot to) {
        string side = pieces.at(from)->side();
        auto taken = shift(from, to);
        bool opened = underAttack(side);
        shift(to, from);
        if (taken) pieces[to] = taken;
        return opened;
    }

public:
    explicit Board(int size) : size(size) {}

    bool isEmpty(int row, int col) const override { return !pieces.count({row, col}); }

    bool place(shared_ptr<Piece> piece, int row, int col) {
        bool secondKing = piece->isKing() && kingOf(piece->side());
        if (!inside({row, col}) || !isEmpty(row, col) || secondKing) return false;
        pieces[{row, col}] = piece;
        return true;
    }

    string move(const string& side, int row, int col, int toRow, int toCol) {
        Spot from{row, col}, to{toRow, toCol};
        if (isEmpty(row, col)) return "empty";
        if (pieces.at(from)->side() != side) return "not-yours";
        if (!canGo(from, to)) return "cannot";
        if (opensKing(from, to)) return "king-open";
        return shift(from, to) ? "took" : "moved";
    }

    vector<string> movesFrom(int row, int col) {
        vector<string> found;
        if (isEmpty(row, col)) return found;
        for (int r = 0; r < size; r++) {
            for (int c = 0; c < size; c++) {
                if (canGo({row, col}, {r, c}) && !opensKing({row, col}, {r, c})) {
                    found.push_back(to_string(r) + "." + to_string(c));
                }
            }
        }
        return found;
    }

    string state(const string& side) {
        vector<Spot> mine;
        for (const auto& [at, p] : pieces) {
            if (p->side() == side) mine.push_back(at);
        }
        bool canMove = false;
        for (auto at : mine) canMove = canMove || !movesFrom(at.first, at.second).empty();
        if (underAttack(side)) return canMove ? "check" : "mate";
        return canMove ? "safe" : "stuck";
    }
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
