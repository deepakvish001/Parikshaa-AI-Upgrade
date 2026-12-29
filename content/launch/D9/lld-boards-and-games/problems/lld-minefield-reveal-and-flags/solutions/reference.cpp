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
    vector<Cell> near(int row, int col) const override {
        vector<Cell> cells;
        for (int r = -1; r <= 1; r++) {
            for (int c = -1; c <= 1; c++) {
                if (r || c) cells.push_back({row + r, col + c});
            }
        }
        return cells;
    }
};

class Sides : public Neighbours {
public:
    vector<Cell> near(int row, int col) const override {
        return {{row - 1, col}, {row, col - 1}, {row, col + 1}, {row + 1, col}};
    }
};

class MineBoard {
    int rows, cols;
    set<Cell> mines, open, flags;
    shared_ptr<Neighbours> neighbours;
    vector<shared_ptr<Watcher>> watchers;
    bool lost = false;

    bool inside(Cell c) const { return c.first >= 0 && c.first < rows && c.second >= 0 && c.second < cols; }

    vector<Cell> nearInside(Cell cell) const {
        vector<Cell> cells;
        for (Cell c : neighbours->near(cell.first, cell.second)) {
            if (inside(c)) cells.push_back(c);
        }
        return cells;
    }

    int number(Cell cell) const {
        int found = 0;
        for (Cell c : nearInside(cell)) found += (int)mines.count(c);
        return found;
    }

    char sign(Cell cell) const {
        if (!open.count(cell)) return flags.count(cell) ? 'F' : '#';
        return mines.count(cell) ? '*' : (char)('0' + number(cell));
    }

    string refusal(Cell cell) const {
        if (state() != "playing") return "over";
        return inside(cell) ? "" : "outside";
    }

    string openFrom(vector<Cell> waiting) {
        size_t before = open.size();
        while (!waiting.empty()) {
            Cell cell = waiting.back();
            waiting.pop_back();
            if (open.count(cell) || flags.count(cell)) continue;
            open.insert(cell);
            if (mines.count(cell)) lost = true;
            else if (number(cell) == 0) {
                for (Cell c : nearInside(cell)) waiting.push_back(c);
            }
        }
        tell((int)(open.size() - before));
        return lost ? "boom" : "safe";
    }

    void tell(int cells) {
        for (auto& watcher : watchers) watcher->opened(cells);
        if (state() == "playing") return;
        for (auto& watcher : watchers) watcher->ended(state());
    }

public:
    MineBoard(int rows, int cols, const vector<Cell>& mines, shared_ptr<Neighbours> neighbours)
        : rows(rows), cols(cols), mines(mines.begin(), mines.end()), neighbours(move(neighbours)) {}

    void addWatcher(shared_ptr<Watcher> watcher) { watchers.push_back(move(watcher)); }

    string reveal(int row, int col) {
        Cell cell{row, col};
        string refused = refusal(cell);
        if (!refused.empty()) return refused;
        if (open.count(cell)) return "open";
        if (flags.count(cell)) return "flagged";
        return openFrom({cell});
    }

    string flag(int row, int col) {
        Cell cell{row, col};
        string refused = refusal(cell);
        if (!refused.empty()) return refused;
        if (open.count(cell)) return "open";
        if (flags.erase(cell)) return "removed";
        flags.insert(cell);
        return "set";
    }

    string revealAround(int row, int col) {
        Cell cell{row, col};
        string refused = refusal(cell);
        if (!refused.empty()) return refused;
        int flagged = 0;
        vector<Cell> hidden;
        for (Cell c : nearInside(cell)) {
            if (flags.count(c)) flagged++;
            else if (!open.count(c)) hidden.push_back(c);
        }
        if (!open.count(cell) || flagged != number(cell) || hidden.empty()) return "wait";
        return openFrom(hidden);
    }

    string state() const {
        if (lost) return "lost";
        return (int)(open.size() + mines.size()) == rows * cols ? "won" : "playing";
    }

    int minesLeft() const { return (int)mines.size() - (int)flags.size(); }

    vector<string> show() const {
        vector<string> lines(rows);
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) lines[r] += sign({r, c});
        }
        return lines;
    }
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
