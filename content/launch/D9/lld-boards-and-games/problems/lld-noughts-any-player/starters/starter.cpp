#include <bits/stdc++.h>
using namespace std;

struct Player {
    virtual ~Player() = default;
    virtual int choose(vector<string> cells) = 0;
};

class Nearest : public Player {
public:
    explicit Nearest(int target) {} // TODO
    int choose(vector<string> cells) override { return 0; }
};

class Game {
public:
    Game(int size, int need, vector<string> marks) {}
    void seat(const string& mark, shared_ptr<Player> player) {}
    string step() { return ""; }
    string turn() const { return ""; }
    string winner() const { return ""; }
    vector<string> rows() const { return {}; }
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
