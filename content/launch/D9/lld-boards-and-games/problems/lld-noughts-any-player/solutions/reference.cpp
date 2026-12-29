#include <bits/stdc++.h>
using namespace std;

struct Player {
    virtual ~Player() = default;
    virtual int choose(vector<string> cells) = 0;
};

class Nearest : public Player {
    int target;

public:
    explicit Nearest(int target) : target(target) {}
    int choose(vector<string> cells) override {
        int best = -1;
        for (int i = 0; i < (int)cells.size(); i++) {
            if (cells[i] != ".") continue;
            if (best < 0 || abs(i - target) < abs(best - target)) best = i;
        }
        return best;
    }
};

class Game {
    int size, need;
    vector<string> marks, cells;
    map<string, shared_ptr<Player>> players;
    int moves = 0;
    string won = "-";
    bool over = false;

    int run(int cell, int dr, int dc, const string& mark) const {
        int r = cell / size + dr, c = cell % size + dc, length = 0;
        while (r >= 0 && r < size && c >= 0 && c < size && cells[r * size + c] == mark) {
            length++;
            r += dr;
            c += dc;
        }
        return length;
    }
    bool hasLine(int cell, const string& mark) const {
        const int ways[4][2] = {{0, 1}, {1, 0}, {1, 1}, {1, -1}};
        for (auto& w : ways)
            if (1 + run(cell, w[0], w[1], mark) + run(cell, -w[0], -w[1], mark) >= need) return true;
        return false;
    }

public:
    Game(int size, int need, vector<string> marks)
        : size(size), need(need), marks(move(marks)), cells(size * size, ".") {}
    void seat(const string& mark, shared_ptr<Player> player) { players[mark] = move(player); }
    string step() {
        if (over) return "over";
        string mark = turn();
        auto it = players.find(mark);
        if (it == players.end()) return "nobody";
        int cell = it->second->choose(cells);
        if (cell < 0 || cell >= (int)cells.size() || cells[cell] != ".") return "refused";
        cells[cell] = mark;
        moves++;
        if (hasLine(cell, mark)) {
            won = mark;
            over = true;
            return "win";
        }
        over = moves == (int)cells.size();
        return over ? "draw" : "ok";
    }
    string turn() const { return over ? "-" : marks[moves % marks.size()]; }
    string winner() const { return won; }
    vector<string> rows() const {
        vector<string> out(size);
        for (int i = 0; i < size * size; i++) out[i / size] += cells[i];
        return out;
    }
};

// ---- The program around your classes. ----
class Script : public Player {
    deque<int> wishes;

public:
    explicit Script(deque<int> wishes) : wishes(move(wishes)) {}
    int choose(vector<string>) override {
        if (wishes.empty()) return -1;
        int cell = wishes.front();
        wishes.pop_front();
        return cell;
    }
};

class Scribbler : public Player {
    string mark;

public:
    explicit Scribbler(string mark) : mark(move(mark)) {}
    int choose(vector<string> cells) override {
        int last = -1;
        for (int i = 0; i < (int)cells.size(); i++) {
            if (cells[i] == ".") last = i;
            cells[i] = mark;
        }
        return last;
    }
};

void show(const vector<string>& words) {
    for (size_t i = 0; i < words.size(); i++) cout << (i ? " " : "") << words[i];
    cout << "\n";
}

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Game>> games;
    while (q--) {
        string name, g, mark;
        int a, b, k;
        cin >> name >> g;
        if (name == "game") {
            cin >> a >> b >> k;
            vector<string> marks(k);
            for (auto& m : marks) cin >> m;
            games[g] = make_shared<Game>(a, b, marks);
            continue;
        }
        Game& game = *games.at(g);
        if (name == "near") { cin >> mark >> a; game.seat(mark, make_shared<Nearest>(a)); }
        else if (name == "script") {
            cin >> mark >> k;
            deque<int> wishes(k);
            for (auto& w : wishes) cin >> w;
            game.seat(mark, make_shared<Script>(wishes));
        }
        else if (name == "scribble") { cin >> mark; game.seat(mark, make_shared<Scribbler>(mark)); }
        else if (name == "play") {
            cin >> k;
            vector<string> words;
            while (k--) words.push_back(game.step());
            show(words);
        }
        else if (name == "turn") cout << game.turn() << "\n";
        else if (name == "winner") cout << game.winner() << "\n";
        else show(game.rows());
    }
}
