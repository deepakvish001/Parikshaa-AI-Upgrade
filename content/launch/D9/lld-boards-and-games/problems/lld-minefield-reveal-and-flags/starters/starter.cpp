#include <bits/stdc++.h>
using namespace std;

using Cell = pair<int, int>;  // row, col

struct Neighbours {
    virtual ~Neighbours() = default;
    virtual vector<Cell> near(int row, int col) const = 0;
};

struct Watcher {
    virtual ~Watcher() = default;
    virtual void opened(int cells) = 0;
    virtual void ended(const string& state) = 0;
};

class AllAround : public Neighbours {
public:
    vector<Cell> near(int row, int col) const override { return {}; } // TODO
};

class Sides : public Neighbours {
public:
    vector<Cell> near(int row, int col) const override { return {}; }
};

class MineBoard {
public:
    MineBoard(int rows, int cols, const vector<Cell>& mines, shared_ptr<Neighbours> neighbours) {}
    string reveal(int row, int col) { return ""; }
    string flag(int row, int col) { return ""; }
    string revealAround(int row, int col) { return ""; }
    string state() const { return ""; }
    int minesLeft() const { return 0; }
    vector<string> show() const { return {}; }
    void addWatcher(shared_ptr<Watcher> watcher) {}
};

// ---- The program around your classes. ----
class Jumps : public Neighbours {
public:
    vector<Cell> near(int row, int col) const override {
        vector<Cell> cells;
        for (int r = -2; r <= 2; r++) {
            for (int c = -2; c <= 2; c++) {
                if (abs(r * c) == 2) cells.push_back({row + r, col + c});
            }
        }
        return cells;
    }
};

class Diary : public Watcher {
    string name;
    const MineBoard* board;

public:
    Diary(string name, const MineBoard* board) : name(move(name)), board(board) {}
    void opened(int cells) override { cout << name << " opened " << cells << " " << board->state() << "\n"; }
    void ended(const string& state) override { cout << name << " ended " << state << "\n"; }
};

int main() {
    int q;
    cin >> q;
    unique_ptr<MineBoard> board;
    while (q--) {
        string name, word;
        int a, b, k;
        cin >> name;
        if (name == "new") {
            cin >> a >> b >> word >> k;
            vector<Cell> mines(k);
            for (auto& cell : mines) cin >> cell.first >> cell.second;
            shared_ptr<Neighbours> near;
            if (word == "all") near = make_shared<AllAround>();
            else if (word == "sides") near = make_shared<Sides>();
            else near = make_shared<Jumps>();
            board = make_unique<MineBoard>(a, b, mines, near);
        } else if (name == "watch") {
            cin >> word;
            board->addWatcher(make_shared<Diary>(word, board.get()));
        } else if (name == "state") cout << board->state() << "\n";
        else if (name == "left") cout << board->minesLeft() << "\n";
        else if (name == "show") {
            for (const auto& line : board->show()) cout << line << "\n";
        } else {
            cin >> a >> b;
            string say = name == "reveal" ? board->reveal(a, b) : name == "flag" ? board->flag(a, b) : board->revealAround(a, b);
            cout << say << "\n";
        }
    }
}
