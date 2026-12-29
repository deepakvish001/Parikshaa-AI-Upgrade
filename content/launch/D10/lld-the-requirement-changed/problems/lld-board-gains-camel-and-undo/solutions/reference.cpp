#include <bits/stdc++.h>
using namespace std;

struct Squares {
    virtual ~Squares() = default;
    virtual bool isFree(int row, int col) const = 0;
};

struct Piece : enable_shared_from_this<Piece> {
    virtual ~Piece() = default;
    virtual char letter() const = 0;
    virtual bool reaches(const Squares& squares, int fromRow, int fromCol, int toRow, int toCol) const = 0;
    virtual shared_ptr<const Piece> after(int fromRow, int fromCol, int toRow, int toCol) const { return shared_from_this(); }
};

class Elephant : public Piece {
public:
    char letter() const override { return 'e'; }
    bool reaches(const Squares& squares, int fromRow, int fromCol, int toRow, int toCol) const override {
        if (fromRow != toRow && fromCol != toCol) return false;
        int steps = abs(toRow - fromRow) + abs(toCol - fromCol);
        int down = (toRow - fromRow) / steps, right = (toCol - fromCol) / steps;
        for (int i = 1; i < steps; i++)
            if (!squares.isFree(fromRow + i * down, fromCol + i * right)) return false;
        return true;
    }
};

class Horse : public Piece {
public:
    char letter() const override { return 'h'; }
    bool reaches(const Squares&, int fromRow, int fromCol, int toRow, int toCol) const override {
        return abs(toRow - fromRow) * abs(toCol - fromCol) == 2;
    }
};

class Camel : public Piece {
    bool canLeap;
    static bool isLeap(int down, int right) { return down * right == 0 && down + right == 3; }

public:
    explicit Camel(bool canLeap = true) : canLeap(canLeap) {}
    char letter() const override { return 'c'; }
    bool reaches(const Squares&, int fromRow, int fromCol, int toRow, int toCol) const override {
        int down = abs(toRow - fromRow), right = abs(toCol - fromCol);
        return max(down, right) == 1 || (canLeap && isLeap(down, right));
    }
    shared_ptr<const Piece> after(int fromRow, int fromCol, int toRow, int toCol) const override {
        if (isLeap(abs(toRow - fromRow), abs(toCol - fromCol))) return make_shared<Camel>(false);
        return shared_from_this();
    }
};

struct Owned {
    string side;
    shared_ptr<const Piece> piece; // none on a free square
};

struct Move {
    int fromRow, fromCol, toRow, toCol;
    Owned before, after, taken;
};

class Board : public Squares {
    vector<vector<Owned>> grid;
    vector<Move> done, undone;

    string turn() const { return done.size() % 2 == 0 ? "white" : "black"; }
    void make(const Move& m) {
        grid[m.fromRow][m.fromCol] = Owned();
        grid[m.toRow][m.toCol] = m.after;
        done.push_back(m);
    }

public:
    explicit Board(int size) : grid(size, vector<Owned>(size)) {}
    bool isFree(int row, int col) const override { return !grid[row][col].piece; }
    bool place(int row, int col, const string& side, shared_ptr<const Piece> piece) {
        if (!isFree(row, col)) return false;
        grid[row][col] = {side, piece};
        return true;
    }
    char at(int row, int col) const {
        if (isFree(row, col)) return '.';
        const Owned& owned = grid[row][col];
        return owned.side == "white" ? (char)toupper(owned.piece->letter()) : owned.piece->letter();
    }
    string move(int fromRow, int fromCol, int toRow, int toCol) {
        Owned mover = grid[fromRow][fromCol], target = grid[toRow][toCol];
        if (!mover.piece) return "empty";
        if (mover.side != turn()) return "turn";
        if (target.piece && target.side == mover.side) return "own";
        if (!mover.piece->reaches(*this, fromRow, fromCol, toRow, toCol)) return "no";
        Owned after{mover.side, mover.piece->after(fromRow, fromCol, toRow, toCol)};
        make({fromRow, fromCol, toRow, toCol, mover, after, target});
        undone.clear();
        return target.piece ? "took" : "ok";
    }
    bool undo() {
        if (done.empty()) return false;
        Move m = done.back();
        done.pop_back();
        grid[m.toRow][m.toCol] = m.taken;
        grid[m.fromRow][m.fromCol] = m.before;
        undone.push_back(m);
        return true;
    }
    bool redo() {
        if (undone.empty()) return false;
        Move m = undone.back();
        undone.pop_back();
        make(m);
        return true;
    }
    vector<char> taken(const string& side) const {
        vector<char> letters;
        for (const Move& m : done)
            if (m.taken.piece && m.after.side == side) letters.push_back(m.taken.piece->letter());
        return letters;
    }
};

// ---- The program around your classes. ----
class Runner : public Piece {
    int breath;

public:
    explicit Runner(int breath) : breath(breath) {}
    char letter() const override { return 'r'; }
    bool reaches(const Squares&, int fromRow, int fromCol, int toRow, int toCol) const override {
        return breath > 0 && abs(toRow - fromRow) == 1 && abs(toCol - fromCol) == 1;
    }
    shared_ptr<const Piece> after(int, int, int, int) const override { return make_shared<Runner>(breath - 1); }
};

shared_ptr<const Piece> makePiece(const string& kind) {
    if (kind == "elephant") return make_shared<Elephant>();
    if (kind == "horse") return make_shared<Horse>();
    if (kind == "camel") return make_shared<Camel>();
    return make_shared<Runner>(3);
}

int main() {
    int q, size = 0;
    cin >> q;
    unique_ptr<Board> board;
    while (q--) {
        string name, side, kind;
        int a, b, c, d;
        cin >> name;
        if (name == "board") {
            cin >> size;
            board = make_unique<Board>(size);
            continue;
        }
        if (name == "place") {
            cin >> a >> b >> side >> kind;
            cout << (board->place(a, b, side, makePiece(kind)) ? "yes" : "no");
        } else if (name == "move") {
            cin >> a >> b >> c >> d;
            cout << board->move(a, b, c, d);
        } else if (name == "taken") {
            cin >> side;
            vector<char> letters = board->taken(side);
            if (letters.empty()) cout << "-";
            for (size_t i = 0; i < letters.size(); i++) cout << (i ? " " : "") << letters[i];
        } else if (name == "show") {
            for (int r = 0; r < size; r++) {
                if (r > 0) cout << "/";
                for (int col = 0; col < size; col++) cout << board->at(r, col);
            }
        } else {
            cout << ((name == "undo" ? board->undo() : board->redo()) ? "yes" : "no");
        }
        cout << "\n";
    }
}
