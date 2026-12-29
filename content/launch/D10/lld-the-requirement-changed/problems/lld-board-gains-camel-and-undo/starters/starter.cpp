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
    // TODO: new, today the board holds the rule
    bool reaches(const Squares& squares, int fromRow, int fromCol, int toRow, int toCol) const override { return false; }
};

class Horse : public Piece {
public:
    char letter() const override { return 'h'; }
    // new, today the board holds the rule
    bool reaches(const Squares& squares, int fromRow, int fromCol, int toRow, int toCol) const override { return false; }
};

class Camel : public Piece {
public:
    char letter() const override { return 'c'; }
    // new
    bool reaches(const Squares& squares, int fromRow, int fromCol, int toRow, int toCol) const override { return false; }
};

class Board : public Squares {
    vector<string> grid;
    string turn = "white";

public:
    explicit Board(int size) : grid(size, string(size, '.')) {}
    bool isFree(int row, int col) const override { return grid[row][col] == '.'; }
    char at(int row, int col) const { return grid[row][col]; }
    bool place(int row, int col, const string& side, shared_ptr<const Piece> piece) {
        if (!isFree(row, col)) return false;
        grid[row][col] = side == "white" ? (char)toupper(piece->letter()) : piece->letter();
        return true;
    }

    string move(int fromRow, int fromCol, int toRow, int toCol) {
        char piece = grid[fromRow][fromCol];
        char target = grid[toRow][toCol];
        bool white = turn == "white";
        if (piece == '.') return "empty";
        if ((isupper(piece) != 0) != white) return "turn";
        if (target != '.' && (isupper(target) != 0) == white) return "own";
        int down = abs(toRow - fromRow), right = abs(toCol - fromCol);
        if (tolower(piece) == 'e') {
            if (down > 0 && right > 0) return "no";
            for (int i = 1; i < max(down, right); i++) {
                int row = fromRow + (toRow > fromRow ? i : toRow < fromRow ? -i : 0);
                int col = fromCol + (toCol > fromCol ? i : toCol < fromCol ? -i : 0);
                if (!isFree(row, col)) return "no";
            }
        } else if (tolower(piece) == 'h') {
            if (down * right != 2) return "no";
        } else {
            return "no";
        }
        grid[fromRow][fromCol] = '.';
        grid[toRow][toCol] = piece;
        turn = white ? "black" : "white";
        return target == '.' ? "ok" : "took";
    }

    // new
    bool undo() { return false; }
    bool redo() { return false; }
    vector<char> taken(const string& side) const { return {}; }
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
