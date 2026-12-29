#include <bits/stdc++.h>
using namespace std;

class Board;

struct Piece {
    virtual ~Piece() = default;
    virtual string side() const = 0;
    virtual vector<pair<int, int>> moves(const Board& board, int row, int col) const = 0;
};

class Board {
    int rows, cols;
    map<pair<int, int>, shared_ptr<Piece>> pieces;

    bool inside(int row, int col) const { return 1 <= row && row <= rows && 1 <= col && col <= cols; }

public:
    Board(int rows, int cols) : rows(rows), cols(cols) {}
    bool put(shared_ptr<Piece> piece, int row, int col) {
        if (!inside(row, col) || at(row, col)) return false;
        pieces[{row, col}] = piece;
        return true;
    }
    shared_ptr<Piece> at(int row, int col) const {
        auto it = pieces.find({row, col});
        return it == pieces.end() ? nullptr : it->second;
    }
    bool canLand(const string& side, int row, int col) const {
        auto there = at(row, col);
        return inside(row, col) && (!there || there->side() != side);
    }
    vector<pair<int, int>> moves(int row, int col) const {
        auto piece = at(row, col);
        if (!piece) return {};
        auto cells = piece->moves(*this, row, col);
        sort(cells.begin(), cells.end());
        return cells;
    }
    bool move(int row, int col, int toRow, int toCol) {
        auto cells = moves(row, col);
        if (find(cells.begin(), cells.end(), make_pair(toRow, toCol)) == cells.end()) return false;
        pieces[{toRow, toCol}] = at(row, col);
        pieces.erase({row, col});
        return true;
    }
};

const pair<int, int> STRAIGHT[] = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

class Cart : public Piece {
    string mySide;
    int reach;

public:
    Cart(string side, int reach) : mySide(side), reach(reach) {}
    string side() const override { return mySide; }
    vector<pair<int, int>> moves(const Board& board, int row, int col) const override {
        vector<pair<int, int>> cells;
        for (auto [dr, dc] : STRAIGHT) {
            for (int step = 1; step <= reach; step++) {
                int r = row + dr * step, c = col + dc * step;
                if (board.canLand(mySide, r, c)) cells.push_back({r, c});
                if (board.at(r, c)) break;
            }
        }
        return cells;
    }
};

class Frog : public Piece {
    string mySide;

public:
    explicit Frog(string side) : mySide(side) {}
    string side() const override { return mySide; }
    vector<pair<int, int>> moves(const Board& board, int row, int col) const override {
        vector<pair<int, int>> cells;
        for (auto [dr, dc] : STRAIGHT)
            if (board.canLand(mySide, row + 2 * dr, col + 2 * dc)) cells.push_back({row + 2 * dr, col + 2 * dc});
        return cells;
    }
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
